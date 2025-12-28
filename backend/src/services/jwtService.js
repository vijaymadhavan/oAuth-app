const jwt = require('jsonwebtoken')

exports.signJwt = user => {
  return jwt.sign(user, process.env.JWT_SECRET, { expiresIn: '1h' })
}

exports.verifyJwt = token => {
  return jwt.verify(token, process.env.JWT_SECRET)
}
