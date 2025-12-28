const express = require('express')
const { authenticateJWT } = require('../middleware/authMiddleware')
const {
  googleCallback,
  githubCallback,
  logOut,
} = require('../controllers/authController')

const router = express.Router()

router.post('/google/callback', googleCallback)
router.post('/github/callback', githubCallback)
router.post('/logout', authenticateJWT, logOut)

module.exports = router
