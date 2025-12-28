<template>
  <div class="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden">
    <!-- Background geometric pattern -->
    <div class="absolute inset-0">
      <div
        class="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.03)_1px,transparent_0)] bg-[length:80px_80px]">
      </div>
      <!-- Additional subtle grid overlay -->
      <div
        class="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[length:40px_40px]">
      </div>
    </div>

    <!-- Main login container -->
    <div class="relative z-10 w-full max-w-md mx-auto">
      <!-- Logo section -->
      <div class="flex justify-center mb-8">
        <div
          class="w-14 h-14 bg-gradient-to-br from-gray-300 via-gray-400 to-gray-600 rounded-xl flex items-center justify-center shadow-2xl">
          <!-- 3D Cube icon -->
          <svg class="w-8 h-8 text-black opacity-80" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        </div>
      </div>

      <!-- Sign in title -->
      <h1 class="text-white text-3xl font-light text-center mb-12 tracking-wide">Sign in</h1>

      <!-- Login card -->
      <div class="bg-gray-900/90 backdrop-blur-sm rounded-3xl p-8 border border-gray-800/50 shadow-2xl">
        <form @submit.prevent="handleLogin">
          <!-- Email section -->
          <div class="mb-8">
            <div class="flex items-center justify-between mb-4">
              <label class="text-gray-300 text-sm font-medium">Email</label>
            </div>

            <div class="relative">
              <input type=" email" placeholder="Your email address"
                class="w-full bg-transparent border-2 border-gray-600 rounded-xl px-4 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-0 transition-all duration-200 text-base" />

            </div>
          </div>


          <!-- Continue button -->
          <button type="submit"
            class="w-full bg-white text-black font-semibold py-4 rounded-xl hover:bg-gray-100 active:bg-gray-200 transition-all duration-200 text-base mb-8 shadow-lg">
            Continue
          </button>
        </form>
        <!-- Divider -->
        <div class="relative mb-8">
          <div class="absolute inset-0 flex items-center">
            <div class="w-full border-t border-gray-700"></div>
          </div>
          <div class="relative flex justify-center">
            <span class="px-6 bg-gray-900 text-gray-400 text-sm font-medium">OR</span>
          </div>
        </div>

        <!-- OAuth buttons grid -->
        <div class="grid gap-4 mb-8">
          <!-- Google -->
          <GoogleLoginButton :onClick="loginWithGoogle" />

          <!-- GitHub -->
          <GithubLoginButton :onClick="loginWithGitHub" />

          <!-- Apple -->
          <!-- <AppleLoginButton :onclick="loginWithApple" /> -->
        </div>

        <!-- Sign up link -->
        <div class="text-center">
          <span class="text-gray-400 text-sm">Don't have an account? </span>

          <router-link to="/signup"
            class="text-gray-300 hover:text-white transition-colors text-sm font-medium underline underline-offset-2">
            Sign up
          </router-link>
          <!-- <a href="#"
            class="text-gray-300 hover:text-white transition-colors text-sm font-medium underline underline-offset-2">
            Sign up
          </a> -->
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, reactive } from 'vue'
import { useRouter } from 'vue-router'
import BaseInput from '../components/ui/BaseInput.vue'
import GoogleLoginButton from '@/components/auth/GoogleLoginButton.vue'
import GithubLoginButton from '../components/auth/GithubLoginButton.vue'
import AppleLoginButton from '../components/auth/AppleLoginButton.vue'
// import GoogleLoginButton from '../components/auth/GoogleLoginButton.vue'
import { useOAuth } from '@/composables/useOAuth';
const { loginWithGoogle, loginWithGitHub } = useOAuth();
const router = useRouter()
// function loginWithGoogle() {
//   window.location.href = 'http://localhost:3000/auth/google'
// }
// function loginWithGitHub() {
//   window.location.href = 'http://localhost:3000/auth/github'
// }

// function loginWithApple() {
//   window.location.href = 'http://localhost:3000/auth/apple'
// }
// Initialize user as a reactive object with default values
const inputUser = reactive({
  email: '',
  password: ''
});

// Initialize errors as a reactive object
const errors = reactive({
  email: '',
  password: ''
});

const handleLogin = () => {
  console.log('User data:', inputUser);
  // Your login logic here
};
onMounted(async () => {
  // Check localStorage first (if you store user info there)
  const user = localStorage.getItem('user')
  if (user) {
    router.push('/dashboard')
    return
  }
})
</script>
