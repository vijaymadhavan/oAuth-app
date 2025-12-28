const axios = require('axios')
const { OAuth2Client } = require('google-auth-library')
const config = require('../config/index')

const client = new OAuth2Client(config.GOOGLE_CLIENT_ID)

async function verifyGoogleIdToken(idToken) {
  const ticket = await client.verifyIdToken({
    idToken,
    audience: config.GOOGLE_CLIENT_ID,
  })
  const payload = ticket.getPayload()
  return payload
}

async function generateGoogleToken(code) {
  const { data } = await axios.post(
    'https://oauth2.googleapis.com/token',
    null,
    {
      params: {
        code,
        client_id: config.GOOGLE_CLIENT_ID,
        client_secret: config.GOOGLE_CLIENT_SECRET,
        redirect_uri: config.GOOGLE_REDIRECT_URI,
        grant_type: 'authorization_code',
      },
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    },
  )
  return data
}

module.exports = { generateGoogleToken, verifyGoogleIdToken }
