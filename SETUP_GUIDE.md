# Development Environment Setup

## Prerequisites Installation

### Windows

#### 1. Node.js
- Download from https://nodejs.org/
- Choose LTS version
- Run installer and follow steps
- Verify: `node --version` and `npm --version`

#### 2. MongoDB
**Option A: Local Installation**
- Download from https://www.mongodb.com/try/download/community
- Run installer
- Service starts automatically
- Verify: `mongod --version`

**Option B: MongoDB Atlas (Recommended)**
- Create account at https://www.mongodb.com/cloud/atlas
- Create free cluster
- Get connection string

#### 3. Git (Optional but Recommended)
- Download from https://git-scm.com/
- Install with defaults
- Verify: `git --version`

#### 4. Visual Studio Code
- Download from https://code.visualstudio.com/
- Install extensions:
  - ES7+ React/Redux/React-Native snippets
  - Tailwind CSS IntelliSense
  - MongoDB for VS Code
  - REST Client

### macOS

```bash
# Using Homebrew
brew install node
brew install mongodb-community
brew services start mongodb-community

# Verify
node --version
npm --version
mongod --version
```

### Linux (Ubuntu/Debian)

```bash
# Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# MongoDB
curl -fsSL https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
sudo systemctl start mongod

# Verify
node --version
npm --version
mongod --version
```

## IDE/Editor Configuration

### VS Code Settings (.vscode/settings.json)

Create `.vscode/settings.json`:
```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "[javascript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "files.exclude": {
    "node_modules": true,
    ".git": true
  }
}
```

### Recommended Extensions

```bash
# Install via CLI
code --install-extension dbaeumer.vscode-eslint
code --install-extension esbenp.prettier-vscode
code --install-extension bradlc.vscode-tailwindcss
code --install-extension MongoDB.mongodb-vscode
code --install-extension Thunder Client
```

## Development Workflow

### Daily Startup

```bash
# Terminal 1: Backend
cd server
npm run dev

# Terminal 2: Frontend
cd client
npm start

# Terminal 3: MongoDB (if local)
mongod

# Access app at http://localhost:3000
```

### Code Style

#### ESLint Configuration

```bash
cd server
npm install --save-dev eslint eslint-config-airbnb-base
npx eslint --init
```

#### Prettier Configuration

Create `.prettierrc`:
```json
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5"
}
```

## Testing Setup (Optional)

### Backend Testing

```bash
cd server
npm install --save-dev jest @testing-library/node

# Create jest.config.js
```

### Frontend Testing

```bash
cd client
npm install --save-dev @testing-library/react @testing-library/jest-dom

# Run tests
npm test
```

## Git Workflow

### Initialize Repository

```bash
git init
git add .
git commit -m "Initial commit: Full-stack MERN app"
```

### Create .gitignore

```
# Dependencies
node_modules/
/.pnp

# Environment variables
.env
.env.local

# Build files
/build
/dist

# Logs
*.log
npm-debug.log*

# IDE
.vscode
.idea
*.swp

# OS
.DS_Store
Thumbs.db

# Database
local.db
```

## Debugging

### Frontend Debugging

```javascript
// Use React Developer Tools
// Install from: https://chrome.google.com/webstore

// Console debugging
console.log('Variable:', variable);
console.table(arrayOfObjects);
console.error('Error:', error);
```

### Backend Debugging

```javascript
// Using VS Code Debugger
// Create .vscode/launch.json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Launch Server",
      "program": "${workspaceFolder}/server/src/server.js",
      "restart": true,
      "console": "integratedTerminal"
    }
  ]
}
```

## Database Tools

### MongoDB Compass (GUI)

```bash
# Download from https://www.mongodb.com/products/compass
# Connect to: mongodb://localhost:27017
```

### MongoDB Atlas Cloud Console

- https://cloud.mongodb.com
- Create collection
- View documents
- Create indexes
- Monitor performance

## API Testing Tools

### Using REST Client Extension

Create `test.rest` file:

```rest
@baseUrl=http://localhost:5000/api

### Register
POST {{baseUrl}}/auth/register
Content-Type: application/json

{
  "name": "Test User",
  "email": "test@example.com",
  "password": "SecurePass123!"
}

### Login
POST {{baseUrl}}/auth/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "SecurePass123!"
}

### Get Profile
GET {{baseUrl}}/user/profile
Authorization: Bearer YOUR_TOKEN_HERE
```

### Using Postman

1. Download Postman from https://www.postman.com/
2. Create collection
3. Add requests with proper headers
4. Set environment variables
5. Test endpoints

### Using cURL

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","password":"SecurePass123!"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"SecurePass123!"}'
```

## Performance Monitoring

### Frontend Lighthouse

1. Open Chrome DevTools (F12)
2. Go to Lighthouse tab
3. Run audit
4. Check scores and recommendations

### Backend Monitoring

Install clinic.js:
```bash
npm install -g clinic
clinic doctor -- node src/server.js
```

## Security Checklist for Development

- [ ] Never commit `.env` files
- [ ] Use `HTTPS` in production
- [ ] Validate all inputs
- [ ] Hash passwords with bcrypt
- [ ] Use JWT with short expiration
- [ ] Implement CORS correctly
- [ ] Add rate limiting
- [ ] Use helmet.js for security headers
- [ ] Implement CSRF protection
- [ ] Regular dependency updates

## Dependency Updates

```bash
# Check for outdated packages
npm outdated

# Update packages safely
npm update

# Update major versions (be careful)
npm install package@latest

# Security audit
npm audit
npm audit fix
```

## Environment Setup Verification

Run this script to verify everything:

```bash
#!/bin/bash

echo "Checking Node.js..."
node --version

echo "Checking npm..."
npm --version

echo "Checking MongoDB..."
mongod --version

echo "Checking MongoDB connection..."
mongo --eval "db.version()"

echo "Setup verification complete!"
```

Save as `verify-setup.sh` and run: `bash verify-setup.sh`

---

**Setup Complete!** 🎉

You're ready to develop the Coding Tracker Web App. Start with the daily startup commands above.
