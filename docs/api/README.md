# API Documentation - NovOffice

## Base URL

```
Development: http://localhost:5000/api
Production:  https://api.novoffice.example.com/api
```

## Authentication

NovOffice utilise **JWT (JSON Web Tokens)** pour l'authentification.

### Obtenir un Token

```http
POST /api/auth/login
```

Le token doit être envoyé dans le header `Authorization` :

```
Authorization: Bearer <your_jwt_token>
```

## Endpoints

### 🔐 Authentication

#### Register

Créer un nouveau compte utilisateur.

```http
POST /api/auth/register
```

**Request Body:**

```json
{
  "email": "user@example.com",
  "password": "SecurePassword123",
  "name": "John Doe"
}
```

**Response (201):**

```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "name": "John Doe"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Errors:**

- `400` - Email, password, or name missing
- `409` - User already exists

---

#### Login

Se connecter avec des identifiants existants.

```http
POST /api/auth/login
```

**Request Body:**

```json
{
  "email": "user@example.com",
  "password": "SecurePassword123"
}
```

**Response (200):**

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "name": "John Doe"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Errors:**

- `400` - Email or password missing
- `401` - Invalid credentials

---

#### Get Profile

Obtenir les informations du profil utilisateur.

```http
GET /api/auth/profile
```

**Headers:**

```
Authorization: Bearer <token>
```

**Response (200):**

```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "name": "John Doe",
      "created_at": "2025-01-01T00:00:00.000Z"
    }
  }
}
```

**Errors:**

- `401` - No token provided / Invalid token / Token expired
- `404` - User not found

---

### ✅ Tasks

Toutes les routes tasks nécessitent l'authentification.

#### Get All Tasks

Récupérer toutes les tâches de l'utilisateur.

```http
GET /api/tasks
```

**Headers:**

```
Authorization: Bearer <token>
```

**Response (200):**

```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "user_id": "uuid",
      "title": "Complete project",
      "description": "Finish the NovOffice MVP",
      "status": "inProgress",
      "priority": "high",
      "due_date": "2025-02-01T00:00:00.000Z",
      "tags": ["work", "urgent"],
      "created_at": "2025-01-01T00:00:00.000Z",
      "updated_at": "2025-01-01T00:00:00.000Z"
    }
  ]
}
```

---

#### Get Task by ID

Récupérer une tâche spécifique.

```http
GET /api/tasks/:id
```

**Parameters:**

- `id` (path) - Task UUID

**Response (200):**

```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "user_id": "uuid",
    "title": "Complete project",
    "description": "Finish the NovOffice MVP",
    "status": "inProgress",
    "priority": "high",
    "due_date": "2025-02-01T00:00:00.000Z",
    "tags": ["work", "urgent"],
    "created_at": "2025-01-01T00:00:00.000Z",
    "updated_at": "2025-01-01T00:00:00.000Z"
  }
}
```

**Errors:**

- `404` - Task not found

---

#### Create Task

Créer une nouvelle tâche.

```http
POST /api/tasks
```

**Request Body:**

```json
{
  "title": "New task",
  "description": "Task description",
  "status": "todo",
  "priority": "medium",
  "due_date": "2025-02-01",
  "tags": ["work"]
}
```

**Required Fields:**

- `title` (string)

**Optional Fields:**

- `description` (string)
- `status` (enum: `todo`, `inProgress`, `completed`) - Default: `todo`
- `priority` (enum: `low`, `medium`, `high`) - Default: `medium`
- `due_date` (ISO date string)
- `tags` (array of strings)

**Response (201):**

```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "id": "uuid",
    "user_id": "uuid",
    "title": "New task",
    "description": "Task description",
    "status": "todo",
    "priority": "medium",
    "due_date": "2025-02-01T00:00:00.000Z",
    "tags": ["work"],
    "created_at": "2025-01-01T00:00:00.000Z",
    "updated_at": "2025-01-01T00:00:00.000Z"
  }
}
```

**Errors:**

- `400` - Task title is required

---

#### Update Task

Modifier une tâche existante.

```http
PUT /api/tasks/:id
```

**Parameters:**

- `id` (path) - Task UUID

**Request Body (partial update):**

```json
{
  "title": "Updated title",
  "status": "completed"
}
```

**Response (200):**

```json
{
  "success": true,
  "message": "Task updated successfully",
  "data": {
    "id": "uuid",
    "user_id": "uuid",
    "title": "Updated title",
    "description": "Task description",
    "status": "completed",
    "priority": "medium",
    "due_date": "2025-02-01T00:00:00.000Z",
    "tags": ["work"],
    "created_at": "2025-01-01T00:00:00.000Z",
    "updated_at": "2025-01-02T00:00:00.000Z"
  }
}
```

**Errors:**

- `404` - Task not found

---

#### Delete Task

Supprimer une tâche.

```http
DELETE /api/tasks/:id
```

**Parameters:**

- `id` (path) - Task UUID

**Response (200):**

```json
{
  "success": true,
  "message": "Task deleted successfully"
}
```

**Errors:**

- `404` - Task not found

---

#### Get Tasks by Status

Filtrer les tâches par statut.

```http
GET /api/tasks/status/:status
```

**Parameters:**

- `status` (path) - Enum: `todo`, `inProgress`, `completed`

**Response (200):**

```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "title": "Task 1",
      "status": "todo",
      ...
    }
  ]
}
```

---

## Error Responses

Toutes les erreurs suivent ce format :

```json
{
  "success": false,
  "message": "Error description"
}
```

### Status Codes

- `200` - OK
- `201` - Created
- `400` - Bad Request (validation error)
- `401` - Unauthorized (authentication error)
- `404` - Not Found
- `409` - Conflict (duplicate resource)
- `429` - Too Many Requests (rate limit)
- `500` - Internal Server Error

---

## Rate Limiting

- **Window**: 15 minutes
- **Max Requests**: 100 per window per IP

**Rate Limit Headers:**

```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1640000000
```

---

## Examples

### cURL Examples

#### Register

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "SecurePassword123",
    "name": "John Doe"
  }'
```

#### Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "SecurePassword123"
  }'
```

#### Create Task

```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "New task",
    "description": "Task description",
    "priority": "high"
  }'
```

#### Get Tasks

```bash
curl -X GET http://localhost:5000/api/tasks \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

### JavaScript/Fetch Examples

#### Login

```javascript
const response = await fetch('http://localhost:5000/api/auth/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    email: 'user@example.com',
    password: 'SecurePassword123',
  }),
})

const data = await response.json()
const token = data.data.token
```

#### Create Task

```javascript
const response = await fetch('http://localhost:5000/api/tasks', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`,
  },
  body: JSON.stringify({
    title: 'New task',
    description: 'Task description',
    priority: 'high',
  }),
})

const data = await response.json()
```

---

## Postman Collection

Un fichier Postman collection est disponible :

```
docs/api/NovOffice.postman_collection.json
```

Importez-le dans Postman pour tester facilement l'API.

---

## OpenAPI/Swagger (Future)

Documentation interactive Swagger sera disponible à :

```
http://localhost:5000/api-docs
```

---

## Changelog

### v0.1.0 (Initial Release)

- ✅ Authentication (register, login, profile)
- ✅ Tasks CRUD
- ✅ Task filtering by status
- ✅ JWT authentication
- ✅ Rate limiting

---

## Support

Pour des questions sur l'API :

- 📖 [Documentation](https://docs.novoffice.example.com)
- 💬 [Discussions GitHub](https://github.com/RaShoto7/NovOffice/discussions)
- 🐛 [Issues](https://github.com/RaShoto7/NovOffice/issues)
