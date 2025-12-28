// services/userService.js
const {
  findUserByProviderId,
  createUser,
  updateUser,
} = require('../models/userModel')

async function findOrCreateUser(oauthUser, action) {
  // let user = await findUserByEmail(oauthUser.email)
  let user = await findUserByProviderId(oauthUser.sub || oauthUser.id)

  if (!user && action === 'signup') {
    user = await createUser({
      providerId: oauthUser.sub || oauthUser.id,
      email: oauthUser.email,
      name: oauthUser.name,
      avatar: oauthUser.picture || oauthUser.avatar_url,
    })
  } else if (user && action === 'signup') {
    // Update existing user's name and avatar on signup
    user = await updateUser(user._id, oauthUser)
  }

  return user
}

async function findUserByProvider(providerId) {
  return await findUserByProviderId(providerId)
}

module.exports = { findOrCreateUser, findUserByProvider }
