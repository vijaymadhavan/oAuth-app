# OAuth Application

A full-stack OAuth application with Google authentication using Vue.js frontend and Node.js backend.

## Setup Instructions

### 1. Google OAuth Configuration

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing project
3. Enable Google+ API and Google Identity Services
4. Create OAuth 2.0 credentials:
   - Go to "Credentials" → "Create Credentials" → "OAuth 2.0 Client IDs"
   - Set Application Type to "Web application"
   - Add authorized redirect URIs:
     - `http://localhost:5173/auth/google/callback` (for development)
     - `https://yourdomain.com/auth/google/callback` (for production)

### 2. Environment Variables

Create a `.env` file in the backend directory:

```env
# Google OAuth Credentials
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here
GOOGLE_REDIRECT_URI=http://localhost:5173/auth/google/callback

# JWT Secret
JWT_SECRET=your_jwt_secret_here
```

### 3. Backend Setup

```bash
cd backend
npm install
npm run dev
```

The backend will start on `http://localhost:3000`

### 4. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will start on `http://localhost:5173`

## Features

- ✅ Google OAuth 2.0 Authentication
- ✅ JWT Token Management
- ✅ Secure Cookie Handling
- ✅ Vue.js 3 with Composition API
- ✅ Vue Router for Navigation
- ✅ Pinia for State Management
- ✅ ESLint Configuration for Code Quality
- ✅ Prettier for Code Formatting

## Security Notes

- Never commit `.env` files or client secrets to version control
- Use environment variables for all sensitive configuration
- Enable HTTPS in production
- Set secure cookie options in production

## Development

- Backend: Node.js with Express
- Frontend: Vue.js 3 with Vite
- Authentication: Google OAuth 2.0
- Code Quality: ESLint + Prettier
