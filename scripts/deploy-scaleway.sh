#!/bin/bash

###############################################################################
# NovOffice Deployment Script for Scaleway VPS (France)
# This script deploys NovOffice on a Scaleway Ubuntu 22.04 VPS
###############################################################################

set -e  # Exit on error

echo "🚀 NovOffice Deployment - Scaleway VPS"
echo "======================================="

# Configuration
VPS_IP="${VPS_IP:-your_vps_ip}"
VPS_USER="${VPS_USER:-root}"
APP_DIR="/var/www/novoffice"
DB_NAME="novoffice"
DB_USER="novoffice_user"
DB_PASSWORD="${DB_PASSWORD:-$(openssl rand -base64 32)}"

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Functions
log_info() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

log_warn() {
    echo -e "${YELLOW}[WARN]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if SSH key exists
if [ ! -f ~/.ssh/id_rsa ]; then
    log_error "SSH key not found. Generate one with: ssh-keygen -t rsa"
    exit 1
fi

log_info "Connecting to Scaleway VPS at $VPS_IP..."

# System Update
ssh $VPS_USER@$VPS_IP << 'ENDSSH'
    set -e

    echo "📦 Updating system packages..."
    apt update && apt upgrade -y

    echo "📦 Installing required packages..."
    apt install -y curl git build-essential nginx postgresql postgresql-contrib

    echo "📦 Installing Node.js 20..."
    curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
    apt install -y nodejs

    echo "✅ System packages installed"
ENDSSH

log_info "Configuring PostgreSQL..."

ssh $VPS_USER@$VPS_IP << ENDSSH
    set -e

    sudo -u postgres psql << EOF
    CREATE DATABASE $DB_NAME;
    CREATE USER $DB_USER WITH ENCRYPTED PASSWORD '$DB_PASSWORD';
    GRANT ALL PRIVILEGES ON DATABASE $DB_NAME TO $DB_USER;
    ALTER DATABASE $DB_NAME OWNER TO $DB_USER;
EOF

    echo "✅ PostgreSQL configured"
ENDSSH

log_info "Deploying application..."

# Create app directory
ssh $VPS_USER@$VPS_IP "mkdir -p $APP_DIR"

# Copy files
log_info "Copying files to VPS..."
rsync -avz --delete \
    --exclude 'node_modules' \
    --exclude '.git' \
    --exclude 'dist' \
    --exclude 'build' \
    ./ $VPS_USER@$VPS_IP:$APP_DIR/

# Install and build
ssh $VPS_USER@$VPS_IP << ENDSSH
    set -e
    cd $APP_DIR

    # Create .env file
    cat > backend/.env << EOF
PORT=5000
NODE_ENV=production
DB_HOST=localhost
DB_PORT=5432
DB_NAME=$DB_NAME
DB_USER=$DB_USER
DB_PASSWORD=$DB_PASSWORD
JWT_SECRET=$(openssl rand -base64 32)
JWT_EXPIRES_IN=7d
ALLOWED_ORIGINS=https://yourdomain.com
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
LOG_LEVEL=info
EOF

    echo "📦 Installing dependencies..."
    npm run install:all

    echo "🔨 Building applications..."
    npm run build

    echo "📊 Running database migrations..."
    psql -U $DB_USER -d $DB_NAME -f database/migrations/001_initial_schema.sql

    echo "✅ Application built"
ENDSSH

log_info "Configuring Nginx..."

ssh $VPS_USER@$VPS_IP << 'ENDSSH'
    set -e

    cat > /etc/nginx/sites-available/novoffice << 'EOF'
# NovOffice Nginx Configuration

# Backend API
server {
    listen 80;
    server_name api.yourdomain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}

# Frontend
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    root /var/www/novoffice/frontend/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
EOF

    # Enable site
    ln -sf /etc/nginx/sites-available/novoffice /etc/nginx/sites-enabled/
    rm -f /etc/nginx/sites-enabled/default

    # Test and reload Nginx
    nginx -t
    systemctl reload nginx

    echo "✅ Nginx configured"
ENDSSH

log_info "Setting up systemd service..."

ssh $VPS_USER@$VPS_IP << 'ENDSSH'
    set -e

    cat > /etc/systemd/system/novoffice-backend.service << EOF
[Unit]
Description=NovOffice Backend API
After=network.target postgresql.service

[Service]
Type=simple
User=www-data
WorkingDirectory=/var/www/novoffice/backend
ExecStart=/usr/bin/node dist/server.js
Restart=always
RestartSec=10
StandardOutput=syslog
StandardError=syslog
SyslogIdentifier=novoffice-backend
Environment=NODE_ENV=production

[Install]
WantedBy=multi-user.target
EOF

    # Reload systemd and start service
    systemctl daemon-reload
    systemctl enable novoffice-backend
    systemctl start novoffice-backend

    echo "✅ Systemd service configured and started"
ENDSSH

log_info "Configuring firewall..."

ssh $VPS_USER@$VPS_IP << 'ENDSSH'
    set -e

    # Allow SSH, HTTP, HTTPS
    ufw allow 22
    ufw allow 80
    ufw allow 443
    ufw --force enable

    echo "✅ Firewall configured"
ENDSSH

log_info "✅ Deployment complete!"
echo ""
echo "======================================="
echo "🎉 NovOffice deployed successfully!"
echo "======================================="
echo ""
echo "Next steps:"
echo "1. Point your domain to: $VPS_IP"
echo "2. Install SSL certificate: certbot --nginx -d yourdomain.com"
echo "3. Update ALLOWED_ORIGINS in backend/.env"
echo "4. Check logs: journalctl -u novoffice-backend -f"
echo ""
echo "Database credentials (save these!):"
echo "  DB_USER: $DB_USER"
echo "  DB_PASSWORD: $DB_PASSWORD"
echo ""
