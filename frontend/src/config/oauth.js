const config = {
  development: {
    google: {
      clientId: import.meta.env.VITE_GOOGLE_CLIENT_ID,
      redirectUri: `${import.meta.env.VITE_APP_URL || 'http://localhost:5173'}/auth/google/callback`,
      scope: 'openid profile email',
      authUrl: 'https://accounts.google.com/o/oauth2/v2/auth',
    },
    github: {
      clientId: import.meta.env.VITE_GITHUB_CLIENT_ID,
      redirectUri: `${import.meta.env.VITE_APP_URL || 'http://localhost:5173'}/auth/github/callback`,
      scope: 'user:email',
      authUrl: 'https://github.com/login/oauth/authorize',
    },
  },
  production: {
    google: {
      clientId: import.meta.env.VITE_GOOGLE_CLIENT_ID,
      redirectUri: `${import.meta.env.VITE_APP_URL}/auth/google/callback`,
      scope: 'openid profile email',
      authUrl: 'https://accounts.google.com/o/oauth2/v2/auth',
    },
    github: {
      clientId: import.meta.env.VITE_GITHUB_CLIENT_ID,
      redirectUri: `${import.meta.env.VITE_APP_URL}/auth/github/callback`,
      scope: 'user:email',
      authUrl: 'https://github.com/login/oauth/authorize',
    },
  },
}

const env = import.meta.env.MODE || 'development'
export const oauthConfig = config[env]
