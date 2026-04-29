# Getting Started Guide

## Quick Start (5 minutes)

### 1. Clone/Download the Project
```bash
# Make sure you have the project files
cd main_project__
```

### 2. Install Dependencies

**Backend:**
```bash
cd server
npm install
cd ..
```

**Frontend:**
```bash
cd client
npm install
cd ..
```

### 3. Configure Environment Variables

**Server (.env):**
```bash
cd server
cp .env.example .env
```

Edit `server/.env`:
```
MONGODB_URI=mongodb://localhost:27017/coding-tracker
JWT_SECRET=dev_secret_key_123456789
PORT=5000
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

**Client (.env.local):**
```bash
cd ../client
cp .env.example .env.local
```

Edit `client/.env.local`:
```
REACT_APP_API_URL=http://localhost:5000/api
```

### 4. Start MongoDB

**If using local MongoDB:**
```bash
# Windows
mongod

# macOS/Linux
brew services start mongodb-community
```

**If using MongoDB Atlas:**
- Create account and cluster at https://www.mongodb.com/cloud/atlas
- Copy connection string to `MONGODB_URI` in `server/.env`

### 5. Start the Application

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

Expected output:
```
Server running on port 5000
MongoDB connected successfully
```

**Terminal 2 - Frontend:**
```bash
cd client
npm start
```

The app should automatically open at `http://localhost:3000`

## Testing the Application

### 1. Home Page
- Visit `http://localhost:3000`
- You should see the hero section with CTA buttons

### 2. Register
1. Click "Register" button
2. Fill in:
   - Name: Your Name
   - Email: test@example.com
   - Password: SecurePass123!
   - Confirm Password: SecurePass123!
3. Click "Create Account"

### 3. Login
1. After registration, you should be redirected to dashboard
2. Or click "Login" and enter your credentials

### 4. Tracker Page
1. Click "Tracker" in navigation
2. Enter your coding usernames:
   - LeetCode: your_leetcode_username
   - Codeforces: your_codeforces_username
3. Click "Save Handles"
4. Click "Fetch Stats" to get your latest statistics

### 5. Dashboard
1. View your statistics
2. See charts showing your progress
3. View platform-specific stats

## Project Structure

```
main_project__/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/       # UI components
│   │   ├── pages/           # Page components
│   │   ├── context/         # Auth context
│   │   ├── utils/           # API calls, helpers
│   │   ├── App.js
│   │   ├── index.css        # Tailwind styles
│   │   └── index.js
│   ├── package.json
│   ├── tailwind.config.js
│   └── .env.example
│
├── server/
│   ├── src/
│   │   ├── config/          # Database config
│   │   ├── models/          # Mongoose models
│   │   ├── controllers/     # Route logic
│   │   ├── routes/          # API routes
│   │   ├── middleware/      # Auth middleware
│   │   ├── utils/           # Helper functions
│   │   └── server.js        # Main server file
│   ├── package.json
│   └── .env.example
│
└── README.md
```

## Common Issues & Solutions

### Issue: "Cannot find module 'mongoose'"
**Solution:**
```bash
cd server
npm install
```

### Issue: MongoDB Connection Error
**Solution:**
1. Check if MongoDB is running: `mongod`
2. Verify MONGODB_URI in .env
3. If using Atlas, check IP whitelist

### Issue: CORS Error in Browser
**Solution:**
1. Ensure server is running on port 5000
2. Check FRONTEND_URL in server/.env is correct

### Issue: "Module not found" errors
**Solution:**
```bash
# In affected directory
rm -rf node_modules package-lock.json
npm install
```

### Issue: Port 3000 or 5000 already in use
**Solution:**
```bash
# Find process using port (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :3000
kill -9 <PID>
```

## Key Features to Explore

### 1. **Authentication**
- Register with email validation
- Login with JWT tokens
- Password strength requirements
- Remember Me checkbox
- Forgot Password functionality

### 2. **Dashboard**
- Real-time statistics
- Interactive charts (using Recharts)
- Platform overview cards
- Weekly progress tracking

### 3. **Tracker**
- Connect multiple coding platforms
- Fetch live statistics
- View problem counts and ratings
- Manage usernames

### 4. **Dark Mode**
- Click the moon/sun icon in navbar
- Persists in localStorage
- Applies to entire application

### 5. **Responsive Design**
- Mobile-friendly navigation
- Touch-optimized buttons
- Responsive grid layouts

## Database Schema

### User Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  bio: String,
  profilePicture: String,
  handles: {
    leetcode: String,
    codeforces: String,
    codechef: String,
    hackerrank: String
  },
  stats: {
    totalProblems: Number,
    platformsConnected: Number,
    streak: Number,
    avgRating: Number
  },
  createdAt: Date,
  updatedAt: Date
}
```

### CodingHandle Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref User),
  platform: String (enum),
  username: String,
  stats: {
    problemsSolved: Number,
    rating: Number,
    ranking: Number,
    lastUpdated: Date
  },
  createdAt: Date,
  updatedAt: Date
}
```

## API Base URL

```
http://localhost:5000/api
```

### Example Request
```javascript
// Using Axios
const response = await axios.get(
  'http://localhost:5000/api/user/profile',
  {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
);
```

## Next Steps

1. **Customize Styling**: Edit Tailwind config in `client/tailwind.config.js`
2. **Add More Features**: Create new routes and controllers
3. **Database**: Set up MongoDB Atlas for production
4. **Deployment**: Deploy to Vercel (frontend) and Render (backend)
5. **Integration**: Connect to real coding platform APIs

## Useful Commands

```bash
# Backend
npm run dev          # Start with nodemon
npm start           # Start production
npm test            # Run tests

# Frontend
npm start           # Start dev server
npm build           # Build for production
npm test            # Run tests
```

## Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MongoDB Docs](https://docs.mongodb.com)
- [Tailwind CSS](https://tailwindcss.com)
- [JWT Authentication](https://jwt.io)

## Support & Help

- Check the main [README.md](./README.md) for detailed documentation
- Review [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for API endpoints
- Check browser console for error messages
- Review server logs for backend errors

---

Happy Coding! 🚀
