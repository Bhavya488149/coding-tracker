# CodeTracker API Documentation

## Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

## Endpoints

### Auth Routes

#### Register
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

**Response:**
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGc...",
  "user": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

#### Forgot Password
```http
POST /api/auth/forgot-password
Content-Type: application/json

{
  "email": "john@example.com"
}
```

#### Reset Password
```http
POST /api/auth/reset-password
Content-Type: application/json

{
  "token": "reset_token_from_email",
  "password": "NewSecurePass123!"
}
```

### User Routes

#### Get Profile
```http
GET /api/user/profile
Authorization: Bearer <token>
```

**Response:**
```json
{
  "_id": "...",
  "name": "John Doe",
  "email": "john@example.com",
  "bio": "Competitive programmer",
  "profilePicture": "url",
  "stats": {
    "totalProblems": 150,
    "platformsConnected": 2,
    "streak": 15,
    "avgRating": 1450
  }
}
```

#### Update Profile
```http
PUT /api/user/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "John Doe",
  "bio": "Updated bio",
  "profilePicture": "image_url"
}
```

#### Get Stats
```http
GET /api/user/stats
Authorization: Bearer <token>
```

**Response:**
```json
{
  "totalProblems": 150,
  "platformsConnected": 2,
  "streak": 15,
  "avgRating": 1450
}
```

### Tracker Routes

#### Add Handles
```http
POST /api/tracker/handles
Authorization: Bearer <token>
Content-Type: application/json

{
  "leetcode": "username_lc",
  "codeforces": "username_cf",
  "codechef": "username_cc",
  "hackerrank": "username_hr"
}
```

#### Get Handles
```http
GET /api/tracker/handles
Authorization: Bearer <token>
```

**Response:**
```json
{
  "leetcode": "username_lc",
  "codeforces": "username_cf",
  "codechef": "username_cc",
  "hackerrank": "username_hr"
}
```

#### Fetch Stats
```http
GET /api/tracker/stats
Authorization: Bearer <token>
```

**Response:**
```json
{
  "leetcode": {
    "solved": 150,
    "rating": 1500,
    "ranking": 5000
  },
  "codeforces": {
    "solved": 200,
    "rating": 1600,
    "ranking": 3000
  },
  "codechef": null,
  "hackerrank": null,
  "platforms": [
    {
      "name": "Leetcode",
      "solved": 150,
      "rating": 1500,
      "ranking": 5000
    }
  ]
}
```

#### Update Handle
```http
PUT /api/tracker/handles/:platform
Authorization: Bearer <token>
Content-Type: application/json

{
  "username": "new_username"
}
```

#### Delete Handle
```http
DELETE /api/tracker/handles/:platform
Authorization: Bearer <token>
```

### Contact Routes

#### Send Message
```http
POST /api/contact
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Feature Request",
  "message": "Please add XYZ feature"
}
```

## Error Responses

### 400 Bad Request
```json
{
  "message": "Validation error description"
}
```

### 401 Unauthorized
```json
{
  "message": "Invalid token"
}
```

### 404 Not Found
```json
{
  "message": "Resource not found"
}
```

### 500 Server Error
```json
{
  "message": "Internal server error"
}
```

## Rate Limiting

Currently not implemented but recommended for production:
- 100 requests per 15 minutes per IP for public endpoints
- 1000 requests per 15 minutes per user for authenticated endpoints

## Version

Current API Version: v1

## Support

For API issues, contact: api-support@codetracker.com
