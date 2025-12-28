<template>
  <p>Logging you in...</p>
</template>
<script setup>
import { useRouter } from 'vue-router'
import { useUserStore } from '../store/user'
import { api } from '../api/axios'

const router = useRouter()
const userStore = useUserStore()

const url = new URL(window.location.href)

if (
  url.pathname === '/auth/google/callback' ||
  url.pathname === '/auth/github/callback'
) try {
  const params = new URLSearchParams(window.location.search)
  const code = params.get('code')
  const state = params.get('state')
  const storedState = sessionStorage.getItem('oauth_state')
  // const codeVerifier = sessionStorage.getItem('code_verifier')

  if (!code || state !== storedState) {
    alert('OAuth verification failed');
    router.push('/login');
  }
  const res = await api.post(`${url.pathname}`, {
    code,
    state: state,
    // code_verifier: codeVerifier,
  });

  userStore.setUser(res.data.userInfo);

  // Small delay to ensure cookie is set
  await new Promise(resolve => setTimeout(resolve, 200));
  sessionStorage.removeItem('code_verifier')
  sessionStorage.removeItem('oauth_state')

  // Redirect to dashboard on success
  window.location.href = '/dashboard';

} catch (err) {
  console.error('Login failed:', err);

  // Redirect to login page on error (400, 401, etc.)
  router.push('/login');
  // or use: window.location.href = '/login';
}

</script>
