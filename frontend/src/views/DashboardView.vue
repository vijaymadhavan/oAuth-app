<template>
  <div v-if="isLoading">Loading...</div>
  <div v-else>
    <div v-if="user">
      <h2>Welcome, {{ user.name }}</h2>
      <img :src="user.picture" class="rounded-full w-16" />
      <p>Email: {{ user.email }}</p>
      <button @click="logout">Logout</button>
    </div>
    <div v-else>
      <p>You are not logged in.</p>
      <RouterLink to="/login">Go to Login</RouterLink>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useUserStore } from '../store/user'
import { api } from '../api/axios'

const userStore = useUserStore()
const { user } = storeToRefs(userStore)
const isLoading = ref(true)
userStore.loadUser()
// const user = userStore.user

async function logout() {
  userStore.logout()
  await api.post('/auth/logout')
  window.location.href = '/login'
}
onMounted(async () => {
  try {
    const { data } = await api.get(`/api/me`)
    alert(JSON.stringify(data))
    userStore.setUser(data)
    // user.value = data
  } catch (err) {
    console.error('Not authenticated', err)
    window.location.href = '/login'
  } finally {
    isLoading.value = false
  }
})
</script>
