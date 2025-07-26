<template>
  <p>Logging you in...</p>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useUserStore } from '../store/user'
import {api} from '../api/axios'

const router = useRouter()
const userStore = useUserStore()

const url = new URL(window.location.href)

if (url.pathname === '/auth/google/callback') {
  try {
    const res = await api.get(`/auth/google/callback${url.search}`, {
      withCredentials: true,
    });
    console.log(res.data);
    userStore.setUser(res.data.user);
    // Delay before routing to ensure cookie is set
    await new Promise(resolve => setTimeout(resolve, 200)); // small delay
    window.location.href = '/dashboard'; // ✅ force reload so cookie is used
    // router.push('/dashboard');
  } catch (err) {
    console.error('Login failed:', err);
    router.push('/login');
  }
}

</script>
