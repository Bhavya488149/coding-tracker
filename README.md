# Coding Tracker Web App

A full-stack MERN application for tracking coding progress across multiple competitive programming platforms.

## Features

- **Multi-Platform Integration**: Connect accounts from LeetCode, Codeforces, CodeChef, and HackerRank
- **Real-time Statistics**: Track problems solved, ratings, and streaks across platforms
- **Dashboard**: Beautiful dashboard with interactive charts and progress visualization
- **User Authentication**: Secure JWT-based authentication with password reset functionality
- **Dark Mode**: Modern UI with dark mode support
- **Responsive Design**: Fully responsive design using Tailwind CSS
- **Contact Form**: Get in touch with support team
- **Profile Management**: Update user profile and manage coding platform connections

## Tech Stack

### Frontend
- React 18
- React Router v6
- Tailwind CSS
- Recharts (for data visualization)
- Axios (HTTP client)
- React Hot Toast (notifications)

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (Authentication)
- Bcryptjs (Password hashing)
- Nodemailer (Email service)

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```
MONGODB_URI=mongodb://localhost:27017/coding-tracker
JWT_SECRET=your_super_secret_jwt_key_change_this
PORT=5000
FRONTEND_URL=http://localhost:3000
```

5. Start the server:
```bash
# Development with auto-reload
npm run dev

# Production
npm start
```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` file from `.env.example`:
```bash
cp .env.example .env.local
```

4. Update `.env.local` with your configuration:
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_GOOGLE_CLIENT_ID=your_google_client_id_here
```

5. Start the development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password
- `POST /api/auth/social-login` - Social login

### User
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update user profile
- `GET /api/user/stats` - Get user statistics

### Tracker
- `POST /api/tracker/handles` - Add coding platform handles
- `GET /api/tracker/handles` - Get user's handles
- `GET /api/tracker/stats` - Fetch stats from all platforms
- `PUT /api/tracker/handles/:platform` - Update specific platform handle
- `DELETE /api/tracker/handles/:platform` - Delete platform handle

### Contact
- `POST /api/contact` - Send contact message
- `GET /api/contact` - Get all messages (admin)
- `PUT /api/contact/:id` - Update message status (admin)

## Project Structure

```
coding-tracker/
├── client/                          # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/             # Reusable components
│   │   ├── context/                # Auth context
│   │   ├── pages/                  # Page components
│   │   ├── utils/                  # Utility functions and API
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   ├── tailwind.config.js
│   └── .env.example
│
├── server/                          # Node/Express backend
│   ├── src/
│   │   ├── config/                 # Database config
│   │   ├── controllers/            # Route controllers
│   │   ├── middleware/             # Auth middleware
│   │   ├── models/                 # Mongoose schemas
│   │   ├── routes/                 # API routes
│   │   ├── utils/                  # Utility functions
│   │   └── server.js
│   ├── package.json
│   └── .env.example
│
└── README.md
```

## Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/coding-tracker
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=7d
PORT=5000
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

### Frontend (.env.local)
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_GOOGLE_CLIENT_ID=your_google_client_id
```

## Database Setup

### MongoDB Atlas (Cloud)
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Add to `.env`: `MONGODB_URI=your_connection_string`

### MongoDB Local
1. Install MongoDB
2. Start MongoDB service
3. Use connection string: `mongodb://localhost:27017/coding-tracker`

## Authentication Flow

1. User registers with email and password
2. Password is hashed using bcryptjs
3. JWT token is generated upon login
4. Token is stored in localStorage
5. Token is sent with every API request in Authorization header
6. Protected routes verify token before allowing access

## API Integration

### Supported Platforms
- **LeetCode**: GraphQL API
- **Codeforces**: REST API
- **CodeChef**: Scraping/Third-party API
- **HackerRank**: REST API

The app automatically fetches statistics from these platforms when you add your username.

## Features Implementation

### Dashboard
- Real-time statistics from connected platforms
- Interactive charts showing progress over time
- Platform-specific stats cards
- Weekly problem-solving trends
- Rating progress visualization

### Tracker Page
- Connect coding platform accounts
- View aggregated statistics
- Manage handles (add, update, delete)
- Automatic stat updates

### Authentication
- Email validation
- Strong password requirements
- Password reset via email
- Remember Me functionality
- Social login support (structure ready)

### User Experience
- Dark mode support
- Responsive mobile design
- Real-time notifications using React Hot Toast
- Loading skeletons for better UX
- Protected routes with automatic redirects

## Deployment

### Frontend (Vercel)
```bash
cd client
npm run build
# Follow Vercel deployment instructions
```

### Backend (Render/Heroku)
```bash
# Ensure .env variables are set in deployment platform
# Push to git repository
# Connect to Render/Heroku
```

## Best Practices Implemented

✅ JWT-based authentication
✅ Password hashing with bcryptjs
✅ Input validation on both frontend and backend
✅ Error handling middleware
✅ CORS configuration
✅ Environment variables for sensitive data
✅ Modular code structure
✅ Reusable components
✅ API request interceptors
✅ Protected routes
✅ Clean code with comments
✅ Responsive design
✅ Loading states and error handling

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check connection string in .env
- Verify network access (if using Atlas)

### CORS Error
- Check FRONTEND_URL in server .env
- Verify CORS middleware in server.js

### API Not Found (404)
- Ensure server is running on port 5000
- Check API endpoint spelling
- Verify routes are properly mounted

### Authentication Issues
- Check JWT_SECRET is same on server
- Verify token format (Bearer token)
- Check token expiration time

## Future Enhancements

- [ ] Leaderboard system
- [ ] Social features (follow users)
- [ ] Contest notifications
- [ ] Mobile app
- [ ] Advanced analytics
- [ ] Achievement system
- [ ] API webhooks
- [ ] WebSocket real-time updates
- [ ] Payment integration for premium features

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT License - feel free to use this project for your own purposes.

## Support

For issues and questions, please contact support@codetracker.com

---

Built with ❤️ by CodeTracker Team
