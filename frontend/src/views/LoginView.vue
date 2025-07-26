<template>
  <div class="p-4">
    <h1>Login</h1>
    <button @click="loginWithGoogle" class="bg-blue-600 text-white px-4 py-2 rounded">
      Login with Google
    </button>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
function loginWithGoogle() {
  window.location.href = 'http://localhost:3000/auth/google'
}
onMounted(async () => {
  // Check localStorage first (if you store user info there)
  const user = localStorage.getItem('user')
  if (user) {
    router.push('/dashboard')
    return
  }
})
</script>
