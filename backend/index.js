require('dotenv').config()
const jwt = require('jsonwebtoken')
const express = require('express')
const axios = require('axios')
const cors = require('cors')
const { verifyGoogleIdToken } = require('./auth/google')

const cookieParser = require('cookie-parser')

const app = express()
app.use(
  cors({
    origin: 'http://localhost:5173', // your frontend origin
    credentials: true, // allow cookies to be sent
  }),
)
app.use(cookieParser())

function authenticateJWT(req, res, next) {
  const token = req.cookies.token
  if (!token) {
    return res.sendStatus(401)
  }

  try {
    const user = jwt.verify(token, process.env.JWT_SECRET)
    req.user = user
    next()
  } catch (err) {
    console.log('err', err)
    return res.sendStatus(403)
  }
}

const CLIENT_ID = process.env.GOOGLE_CLIENT_ID
const CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET
const REDIRECT_URI = process.env.GOOGLE_REDIRECT_URI

app.get('/auth/google', (req, res) => {
  const redirectUrl = `https://accounts.google.com/o/oauth2/v2/auth?response_type=code&client_id=${CLIENT_ID}&redirect_uri=${REDIRECT_URI}&scope=profile email&access_type=offline`
  res.redirect(redirectUrl)
})

app.get('/auth/google/callback', async (req, res) => {
  const code = req.query.code
  try {
    const { data } = await axios.post(
      'https://oauth2.googleapis.com/token',
      null,
      {
        params: {
          code,
          client_id: CLIENT_ID,
          client_secret: CLIENT_SECRET,
          redirect_uri: REDIRECT_URI,
          grant_type: 'authorization_code',
        },
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      },
    )
    console.log('got data from google', data)
    try {
      const googleUser = await verifyGoogleIdToken(data.id_token)
      // console.log("googleUser", googleUser);

      // Example: Find or create user in your DB here
      // const user = await db.users.findOrCreate({ email: googleUser.email });

      // Issue your app's own JWT
      const userInfo = {
        sub: googleUser.sub,
        email: googleUser.email,
        name: googleUser.name,
        picture: googleUser.picture,
      }
      const appJwt = jwt.sign(userInfo, process.env.JWT_SECRET, {
        expiresIn: '1h',
      })
      // Set cookie securely
      res.cookie('token', appJwt, {
        httpOnly: true,
        secure: false, // true in production with HTTPS
        sameSite: 'Lax',
      })
      // console.log("appJwt", appJwt);
      console.log('sending back resonse')
      return res.json({ token: appJwt, user: userInfo })
    } catch (err) {
      console.error('Invalid Google ID token', err)
      res.status(401).json({ error: 'Invalid Google ID token' })
    }

    // Use the access token to fetch user info
    // const userInfo = await axios.get(`https://www.googleapis.com/oauth2/v2/userinfo`, {
    //   headers: { Authorization: `Bearer ${data.access_token}` },
    // });
    // const payload = {
    //   sub: userInfo.data.id,
    //   name: userInfo.data.name,
    //   email: userInfo.data.email,
    //   picture: userInfo.data.picture,
    // }

    // const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' })

    // Set cookie securely
    // res.cookie('token', token, {
    //   httpOnly: true,
    //   secure: false, // true in production with HTTPS
    //   sameSite: 'Lax',
    // })
    // Optionally redirect to frontend
    // res.redirect('http://localhost:5173/dashboard')

    // Respond to frontend (for now just show JSON)
    // console.log("userInfo", userInfo.data);
    // return res.send({"user": userInfo.data, "token": token});

    // } catch (err) {
    //     console.error(err.response?.data || err);
    //     res.status(500).send('Auth failed');
    //   }
  } catch (err) {
    console.error(err.response?.data || err)
    res.status(500).send('Auth failed')
  }
})

app.post('/auth/logout', (req, res) => {
  res.clearCookie('token')
  res.sendStatus(204)
})
app.get('/api/me', authenticateJWT, (req, res) => {
  res.json(req.user)
})

app.listen(3000, () => {
  console.log('Backend listening at http://localhost:3000')
})
