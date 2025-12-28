const {
  generateGoogleToken,
  verifyGoogleIdToken,
} = require('../services/googleService')
const {
  exchangeCodeForToken,
  getGitHubUser,
} = require('../services/githubService')
const { validateState } = require('../utils/stateUtils')
const { signJwt } = require('../services/jwtService')
const {
  findUserByProvider,
  findOrCreateUser,
} = require('../services/userService')

exports.googleCallback = async (req, res) => {
  try {
    console.log('googleCallback', req.body)
    const { code, state } = req.body
    console.log(code, state)
    const action = validateState(state)

    const tokenResponse = await generateGoogleToken(code)
    const googleUser = await verifyGoogleIdToken(tokenResponse.id_token)
    if (action === 'login') {
      const user = await findUserByProvider(googleUser.sub)
      if (!user) {
        // Return a 404 if user doesn't exist (you can also use 401/403 if you prefer)
        return res
          .status(401)
          .json({ error: 'User does not exist. Please sign up first.' })
      }
      // Login logic
    }

    const user = await findOrCreateUser(googleUser, action)
    // Signup logic\
    if (!user) {
      return res.status(500).json({ error: 'Failed to create user' })
    }

    const userInfo = {
      providerId: user.providerId,
      email: user.email,
      name: user.name,
      avatar: user.avatar,
    }
    const token = signJwt(userInfo)
    res.cookie('token', token, { httpOnly: true, sameSite: 'Lax' })
    res.json({ token, userInfo })
  } catch (err) {
    console.error(err)
    if (['Invalid state', 'State expired'].includes(err.message)) {
      return res.status(400).json({ error: err.message })
    }
    if (err.message) {
      res.status(500).send('Auth failed')
    }
  }
}

exports.githubCallback = async (req, res) => {
  try {
    const { code, state } = req.body
    const action = validateState(state)

    const tokenResponse = await exchangeCodeForToken(code)
    const { user: githubUser, primaryEmail: email } = await getGitHubUser(
      tokenResponse.access_token,
    )
    if (action === 'login') {
      // Login logic
      const user = await findUserByProvider(githubUser.id)
      if (!user) {
        // Return a 404 if user doesn't exist (you can also use 401/403 if you prefer)
        return res
          .status(401)
          .json({ error: 'User does not exist. Please sign up first.' })
      }
    }
    // } else if (action === 'signup') {
    // const user = findOrCreateUser({ ...githubUser, email: pEmail }, action)
    // Signup logic
    // }

    const user = await findOrCreateUser({ ...githubUser, email }, action)
    const userInfo = {
      providerId: user.providerId,
      email: user.email,
      name: user.name,
      picture: user.picture,
    }
    const token = signJwt(userInfo)
    res.cookie('token', token, { httpOnly: true, sameSite: 'Lax' })
    res.json({ token, userInfo })
  } catch (err) {
    console.error(err)
    if (err.message) {
      res.status(500).send('Auth failed')
    }
  }
}
exports.logOut = async (req, res) => {
  res.clearCookie('token')
  res.sendStatus(204)
}
exports.getUser = async (req, res) => {
  res.json({ userInfo: req.user })
}
