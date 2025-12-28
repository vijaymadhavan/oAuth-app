const jwt = require('jsonwebtoken')
const config = require('../config/index')

function authenticateJWT(req, res, next) {
  const token = req.cookies.token
  if (!token) {
    return res.sendStatus(401)
  }

  try {
    const user = jwt.verify(token, config.JWT_SECRET)
    req.user = user
    next()
  } catch (err) {
    console.log('err', err)
    return res.sendStatus(401)
  }
}

module.exports = { authenticateJWT }
