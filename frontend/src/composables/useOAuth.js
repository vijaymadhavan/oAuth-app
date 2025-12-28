import { oauthConfig } from '@/config/oauth'
import { generateCodeVerifier, generateCodeChallenge } from './pkce'

export function useOAuth() {
  const GoogleAuthUrl = async (action, additionalData = {}) => {
    // const codeVerifier = generateCodeVerifier()
    // const codeChallenge = await generateCodeChallenge(codeVerifier)
    const oauthState = generateState(action, additionalData)
    // console.log('code Challenge', codeChallenge)
    // console.log('oauthState', oauthState)
    // Store in sessionStorage (secure per-tab)
    // sessionStorage.setItem('code_verifier', codeVerifier)
    // sessionStorage.setItem('oauth_state', oauthState)
    const params = new URLSearchParams({
      client_id: oauthConfig.google.clientId,
      redirect_uri: oauthConfig.google.redirectUri,
      response_type: 'code',
      scope: oauthConfig.google.scope,
      access_type: 'offline',
      prompt: 'consent',
      state: oauthState,
      // code_challenge: codeChallenge,
      // code_challenge_method: 'S256',
    })

    // if (state) params.append('state', state)
    return `${oauthConfig.google.authUrl}?${params}`
  }

  // const loginWithGitHub = (state = null) => {
  //   const params = new URLSearchParams({
  //     client_id: oauthConfig.github.clientId,
  //     redirect_uri: oauthConfig.github.redirectUri,
  //     scope: oauthConfig.github.scope,
  //     state: JSON.stringify({
  //       random: generateState(),
  //       action: state,
  //       timestamp: Date.now(),
  //     }),
  //   })

  //   window.location.href = `${oauthConfig.github.authUrl}?${params}`
  // }

  const generateState = (action, additionalData = {}) => {
    return JSON.stringify({
      random:
        crypto.randomUUID() || Math.random().toString(36).substring(2, 15),
      action: action,
      timestamp: Date.now(),
      ...additionalData,
    })
  }

  const createOAuthUrl = async (provider, action, additionalData = {}) => {
    const config = oauthConfig[provider]
    // const codeVerifier = generateCodeVerifier()
    // const codeChallenge = await generateCodeChallenge(codeVerifier)
    const oauthState = generateState(action, additionalData)
    // console.log('code Challenge', codeChallenge)
    // console.log('oauthState', oauthState)
    // Store in sessionStorage (secure per-tab)
    // sessionStorage.setItem('code_verifier', codeVerifier)
    // sessionStorage.setItem('oauth_state', oauthState)
    const params = new URLSearchParams({
      client_id: config.clientId,
      redirect_uri: config.redirectUri,
      scope: config.scope,
      state: oauthState,
      // code_challenge: codeChallenge,
      // code_challenge_method: 'S256',
    })

    return `${config.authUrl}?${params}`
  }
  const loginWithGoogle = async (additionalData = {}) => {
    window.location.href = await GoogleAuthUrl('login', additionalData)
  }

  const signupWithGoogle = async (additionalData = {}) => {
    window.location.href = await GoogleAuthUrl('signup', additionalData)
  }

  const loginWithGitHub = async (additionalData = {}) => {
    window.location.href = await createOAuthUrl(
      'github',
      'login',
      additionalData,
    )
  }

  const signupWithGitHub = async (additionalData = {}) => {
    window.location.href = await createOAuthUrl(
      'github',
      'signup',
      additionalData,
    )
  }

  return {
    loginWithGoogle,
    loginWithGitHub,
    signupWithGoogle,
    signupWithGitHub,
    config: oauthConfig,
  }
}
