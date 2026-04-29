# Deployment Guide

## Pre-Deployment Checklist

- [ ] All environment variables configured
- [ ] MongoDB Atlas cluster created
- [ ] Frontend build completed successfully
- [ ] Backend tests passing
- [ ] HTTPS enabled
- [ ] CORS properly configured
- [ ] Error logging configured
- [ ] Database backups enabled

## Frontend Deployment (Vercel)

### Step 1: Build the Project
```bash
cd client
npm run build
```

### Step 2: Create Vercel Account
1. Go to https://vercel.com
2. Sign up with GitHub/GitLab account
3. Import your repository

### Step 3: Configure Environment Variables
In Vercel Dashboard:
```
REACT_APP_API_URL=https://your-backend-url.com/api
REACT_APP_GOOGLE_CLIENT_ID=your_google_client_id
```

### Step 4: Deploy
1. Click "Deploy"
2. Wait for deployment to complete
3. Your app will be live at `https://your-app.vercel.app`

### Step 5: Configure Custom Domain (Optional)
1. In Vercel Dashboard → Settings
2. Add your custom domain
3. Update DNS records

## Backend Deployment (Render.com)

### Step 1: Create Render Account
1. Go to https://render.com
2. Sign up with GitHub account

### Step 2: Create New Web Service
1. Click "New +"
2. Select "Web Service"
3. Connect GitHub repository

### Step 3: Configure Service
```
Name: coding-tracker-api
Runtime: Node
Build Command: npm install
Start Command: npm start
```

### Step 4: Set Environment Variables
In Render Dashboard:
```
MONGODB_URI=your_mongodb_atlas_uri
JWT_SECRET=your_secret_key (change this!)
JWT_EXPIRE=7d
PORT=5000
FRONTEND_URL=https://your-app.vercel.app
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
NODE_ENV=production
```

### Step 5: Deploy
1. Click "Create Web Service"
2. Render will automatically deploy on every push

## MongoDB Atlas Setup

### Step 1: Create Account
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for free account

### Step 2: Create Cluster
1. Create a free cluster
2. Wait for deployment (5-10 minutes)

### Step 3: Set Network Access
1. Go to Network Access
2. Add your IP address or 0.0.0.0/0 for testing
3. Create database user

### Step 4: Get Connection String
1. Click "Connect"
2. Choose "Connect your application"
3. Copy connection string
4. Replace `<password>` with your password

Example:
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/coding-tracker
```

## Email Configuration (Gmail)

### Step 1: Enable 2-Factor Authentication
1. Go to Google Account settings
2. Enable 2-Factor Authentication

### Step 2: Generate App Password
1. Go to https://myaccount.google.com/apppasswords
2. Select Mail and Windows Computer
3. Generate password
4. Copy the generated password

### Step 3: Configure Environment Variable
```
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=generated_app_password
```

## Domain & SSL Configuration

### Using Render Custom Domain
1. In Render Dashboard → Settings → Custom Domain
2. Add your domain
3. Update DNS records with provided values
4. SSL certificate auto-generated

### Using Vercel Custom Domain
1. In Vercel Dashboard → Settings → Domains
2. Add domain
3. Update DNS records
4. SSL auto-configured

## Post-Deployment

### Step 1: Test API
```bash
curl https://your-backend-url.com/health
```

Expected response:
```json
{"status":"API is running"}
```

### Step 2: Test Authentication
```bash
curl -X POST https://your-backend-url.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password"}'
```

### Step 3: Monitor Logs
- Render: Dashboard → Logs
- Vercel: Dashboard → Functions or Analytics

### Step 4: Set Up Monitoring
```bash
# Consider using services like:
# - LogRocket for frontend monitoring
# - Sentry for error tracking
# - New Relic for performance monitoring
```

## CI/CD Pipeline (GitHub Actions)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Install dependencies
      run: |
        cd client && npm install
        cd ../server && npm install
    
    - name: Build frontend
      run: cd client && npm run build
    
    - name: Run tests (optional)
      run: cd server && npm test
```

## Security Best Practices

### 1. Environment Variables
- Never commit `.env` files
- Use `.env.example` for template
- Different secrets for each environment

### 2. HTTPS
- Always use HTTPS in production
- Automatically enabled on Vercel/Render

### 3. CORS Configuration
Update in `server.js`:
```javascript
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true,
}));
```

### 4. Rate Limiting
Install express-rate-limit:
```bash
npm install express-rate-limit
```

Add to server:
```javascript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});

app.use('/api/', limiter);
```

### 5. Database Backups
MongoDB Atlas automatically backs up your data. Set up:
1. Go to Backup in MongoDB Atlas
2. Enable Continuous Backup
3. Set retention to at least 35 days

## Troubleshooting

### Issue: MongoDB Connection Timeout
**Solution:**
1. Check IP whitelist in MongoDB Atlas
2. Verify credentials in connection string
3. Ensure VPC peering if using custom VPC

### Issue: API 503 Service Unavailable
**Solution:**
1. Check server logs
2. Restart the service
3. Verify all environment variables are set

### Issue: CORS Errors in Production
**Solution:**
```javascript
// Update CORS configuration
app.use(cors({
  origin: process.env.FRONTEND_URL,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true,
}));
```

### Issue: Email Not Sending
**Solution:**
1. Verify Gmail app password
2. Check email configuration in `.env`
3. Review server logs for errors
4. Ensure less secure app access is enabled

## Scaling Considerations

### Database
- MongoDB Atlas auto-scaling enabled
- Consider dedicated cluster for production
- Enable sharding for large datasets

### Backend
- Use Redis for caching
- Implement database indexing
- Use CDN for static assets
- Consider load balancing

### Frontend
- Implement code splitting
- Use image optimization
- Enable caching headers

## Monitoring & Analytics

### Frontend
```bash
npm install react-router-analytics
```

### Backend
```bash
npm install morgan express-async-errors
```

Add logging:
```javascript
import morgan from 'morgan';
app.use(morgan('combined'));
```

## Rollback Procedure

### Render.com
1. Go to Deployments
2. Click on previous deployment
3. Click "Redeploy"

### Vercel
1. Go to Deployments
2. Click "..." on previous version
3. Click "Rollback"

## Success Checklist

- [ ] Frontend accessible via custom domain
- [ ] Backend API responding correctly
- [ ] Authentication flow working
- [ ] Database connection stable
- [ ] Email notifications sending
- [ ] Error logging configured
- [ ] HTTPS enabled everywhere
- [ ] Environment variables secured
- [ ] Database backups enabled
- [ ] Monitoring alerts set up

## Additional Resources

- [Render Docs](https://render.com/docs)
- [Vercel Docs](https://vercel.com/docs)
- [MongoDB Atlas Docs](https://docs.atlas.mongodb.com)
- [Security Best Practices](https://owasp.org/www-project-top-ten/)

---

Congratulations! Your application is now live! 🚀
