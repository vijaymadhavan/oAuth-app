const { findUserByProvider } = require('../services/userService')

exports.getUser = async (req, res) => {
  try {
    const req_u = req.user
    const user = await findUserByProvider(req_u.providerId)
    const userInfo = {
      providerId: user.providerId,
      email: user.email,
      name: user.name,
      picture: user.avatar,
    }
    res.json({ ...req_u, ...userInfo })
  } catch (err) {
    console.log(err)
    return res
      .status(404)
      .json({ error: 'User does not exist. Please sign up first.' })
  }
}
