const axios = require('axios')
const config = require('../config/index')

async function exchangeCodeForToken(code) {
  const tokenRes = await axios.post(
    'https://github.com/login/oauth/access_token',
    {
      client_id: config.GITHUB_CLIENT_ID,
      client_secret: config.GITHUB_CLIENT_SECRET,
      code,
    },
    {
      headers: { Accept: 'application/json' },
    },
  )
  return tokenRes.data
}

async function getGitHubUser(access_token) {
  // Step 2: Fetch GitHub user
  const userRes = await axios.get('https://api.github.com/user', {
    headers: { Authorization: `Bearer ${access_token}` },
  })

  const emailRes = await axios.get('https://api.github.com/user/emails', {
    headers: { Authorization: `Bearer ${access_token}` },
  })

  const primaryEmail = emailRes.data.find(e => e.primary && e.verified)?.email
  return { user: userRes.data, primaryEmail }
}

module.exports = { exchangeCodeForToken, getGitHubUser }
