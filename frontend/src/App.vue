<!-- <script setup>
import HelloWorld from './components/HelloWorld.vue'
</script> -->

<!-- <template>
  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="/vite.svg" class="logo" alt="Vite logo" />
    </a>
    <a href="https://vuejs.org/" target="_blank">
      <img src="./assets/vue.svg" class="logo vue" alt="Vue logo" />
    </a>
  </div>
  <HelloWorld msg="Vite + Vue" />
</template> -->

<script setup>
// import { ref, onMounted } from 'vue'

// const user = ref(null)

// function loginWithGoogle() {
//   window.location.href = 'http://localhost:3000/auth/google'
// }

// onMounted(async () => {
//   const url = new URL(window.location.href)
//   if (url.pathname === '/auth/google/callback') {
//     try {
//       const response = await fetch('http://localhost:3000' + url.pathname + url.search)
//       user.value = await response.json()
//       history.pushState({}, '', '/') // clean up URL
//     } catch (err) {
//       console.error('Login failed:', err)
//     }
//   }
// })
</script>
<!-- 
<template>
  <div class="p-4">
    <h1>OAuth Login Demo</h1>
    <button @click="loginWithGoogle" class="bg-blue-500 text-white px-4 py-2 rounded">
      Login with Google
    </button>

    <div v-if="user" class="mt-4">
      <h2>Welcome, {{ user.name }}</h2>
      <img :src="user.picture" alt="avatar" class="w-16 rounded-full" />
      <p>Email: {{ user.email }}</p>
    </div>
  </div>
</template> -->

<template>
  <router-view />
</template>
<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}

.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}

.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
