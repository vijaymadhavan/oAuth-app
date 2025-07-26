import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  const user = ref(null)

  function setUser(data) {
    user.value = data
    localStorage.setItem('user', JSON.stringify(data))
  }

  function loadUser() {
    const data = localStorage.getItem('user')
    if (data) user.value = JSON.parse(data)
  }

  function logout() {
    user.value = null
    localStorage.removeItem('user')
  }

  return { user, setUser, loadUser, logout }
})
