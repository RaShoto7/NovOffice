#!/bin/bash

###############################################################################
# NovOffice Deployment Script for OVH VPS (France)
# This script deploys NovOffice on an OVH Ubuntu 22.04 VPS
###############################################################################

set -e  # Exit on error

echo "🚀 NovOffice Deployment - OVH VPS"
echo "=================================="

# Configuration
VPS_IP="${VPS_IP:-your_vps_ip}"
VPS_USER="${VPS_USER:-ubuntu}"
APP_DIR="/var/www/novoffice"
DB_NAME="novoffice"
DB_USER="novoffice_user"
DB_PASSWORD="${DB_PASSWORD:-$(openssl rand -base64 32)}"

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

log_info() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

log_info "Connecting to OVH VPS at $VPS_IP..."

# Similar to Scaleway script but optimized for OVH
# (OVH-specific configurations can be added here)

log_info "Deployment process is similar to Scaleway."
log_info "For OVH-specific optimizations, refer to OVH documentation."

# Execute deployment steps
bash ./scripts/deploy-scaleway.sh

log_info "✅ OVH deployment complete!"
