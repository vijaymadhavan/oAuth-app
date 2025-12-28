<template>
  <div class="min-h-screen bg-gray-100 flex items-center justify-center p-6">
    <div v-if="isLoading" class="text-gray-600 text-lg font-medium">
      Loading...
    </div>

    <div v-else class="w-full max-w-md">
      <div v-if="user" class="bg-white shadow-xl rounded-2xl p-6 flex flex-col items-center space-y-4">
        <h2 class="text-2xl font-bold text-gray-800">Welcome, {{ user.name }}</h2>
        <img :src="user.avatar || user.picture" alt="User Avatar"
          class="rounded-full w-24 h-24 shadow-md ring-2 ring-gray-200" />
        <p class="text-gray-600 text-sm">Email: {{ user.email }}</p>
        <!-- Meta Info -->
        <div class="w-full border-t pt-4 mt-4 text-sm text-gray-400 text-center">
          <p>Session Active</p>
          <p>
            Issued: {{ formatTimestamp(user.iat) }} <br />
            Expires: {{ formatTimestamp(user.exp) }}
          </p>
        </div>
        <button @click="logout" class="mt-4 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-all">
          Logout
        </button>
      </div>

      <div v-else class="bg-white shadow-md rounded-xl p-6 text-center space-y-4">
        <p class="text-gray-700 text-lg">You are not logged in.</p>
        <RouterLink to="/login" class="text-blue-600 font-medium hover:underline">
          Go to Login
        </RouterLink>
      </div>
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
    userStore.logout()
    window.location.href = '/login'
  } finally {
    isLoading.value = false
  }
})
const formatTimestamp = (unix) => {
  return new Date(unix * 1000).toLocaleString()
}
</script>
