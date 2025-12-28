const dotenv = require('dotenv')
dotenv.config()

const config = {
  GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
  GOOGLE_REDIRECT_URI: process.env.GOOGLE_REDIRECT_URI,
  GITHUB_CLIENT_ID: process.env.GITHUB_CLIENT_ID,
  GITHUB_CLIENT_SECRET: process.env.GITHUB_CLIENT_SECRET,
  JWT_SECRET: process.env.JWT_SECRET,
  SESSION_SECRET: process.env.SESSION_SECRET,
  NODE_ENV: process.env.NODE_ENV || 'development', // Default to 'development'
  MONGODB_URI: process.env.MONGODB_URI,
  PORT: process.env.PORT || 3000,
}

// // Validate required environment variables
// const requiredVars = [
//   'GOOGLE_CLIENT_ID',
//   'GOOGLE_CLIENT_SECRET',
//   'GOOGLE_REDIRECT_URI',
//   'GITHUB_CLIENT_ID',
//   'GITHUB_CLIENT_SECRET',
// ];

// for (const key of requiredVars) {
//   if (!config[key]) {
//     throw new Error(`Missing required environment variable: ${key}`);
//   }
// }

module.exports = config
