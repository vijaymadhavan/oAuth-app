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

      <!-- Sign up title -->
      <h1 class="text-white text-3xl font-light text-center mb-12 tracking-wide">Sign Up</h1>

      <!-- Login card -->
      <div class="bg-gray-900/90 backdrop-blur-sm rounded-3xl p-8 border border-gray-800/50 shadow-2xl">
        <!--  test-->
        <!-- First & Last Name -->
        <div class="mb-8">
          <div class="flex gap-4">
            <!-- First Name -->
            <div class="w-1/2">
              <label class="block text-gray-300 text-sm font-medium mb-2">First name</label>
              <input type="text" placeholder="Your first name"
                class="w-full bg-transparent border-2 border-gray-600 rounded-xl px-4 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-0 transition-all duration-200 text-base" />
            </div>

            <!-- Last Name -->
            <div class="w-1/2">
              <label class="block text-gray-300 text-sm font-medium mb-2">Last name</label>
              <input type="text" placeholder="Your last name"
                class="w-full bg-transparent border-2 border-gray-600 rounded-xl px-4 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-0 transition-all duration-200 text-base" />
            </div>
          </div>
        </div>
        <!-- test comlete -->

        <!-- Email section -->
        <div class="mb-8">
          <div class="flex items-center justify-between mb-4">
            <label class="text-gray-300 text-sm font-medium">Email</label>
          </div>

          <div class="relative">
            <input type="email" placeholder="Your email address"
              class="w-full bg-transparent border-2 border-gray-600 rounded-xl px-4 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-0 transition-all duration-200 text-base" />
          </div>
        </div>

        <!-- Continue button -->
        <button
          class="w-full bg-white text-black font-semibold py-4 rounded-xl hover:bg-gray-100 active:bg-gray-200 transition-all duration-200 text-base mb-8 shadow-lg">
          Continue
        </button>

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
          <button @click="signupWithGoogle"
            class="group w-full bg-transparent border-2 border-gray-700 text-white py-4 rounded-xl hover:bg-gray-800 hover:border-gray-600 active:bg-gray-750 transition-all duration-200 flex items-center justify-center gap-3">
            <div class="flex items-center justify-center w-6 h-6">
              <svg viewBox="0 0 24 24" class="w-5 h-5">
                <path fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
            </div>
            <span class="font-medium">Continue with Google</span>
          </button>

          <!-- GitHub -->
          <button @click="signupWithGitHub"
            class="group w-full bg-transparent border-2 border-gray-700 text-white py-4 rounded-xl hover:bg-gray-800 hover:border-gray-600 active:bg-gray-750 transition-all duration-200 flex items-center justify-center gap-3">
            <div class="flex items-center justify-center w-6 h-6">
              <svg class="w-5 h-5 fill-white" viewBox="0 0 24 24">
                <path
                  d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </div>
            <span class="font-medium">Continue with GitHub</span>
          </button>

          <!-- Apple -->
          <button @click="loginWithApple"
            class="group w-full bg-transparent border-2 border-gray-700 text-white py-4 rounded-xl hover:bg-gray-800 hover:border-gray-600 active:bg-gray-750 transition-all duration-200 flex items-center justify-center gap-3">
            <div class="flex items-center justify-center w-6 h-6">
              <svg class="w-5 h-5 fill-white" viewBox="0 0 24 24">
                <path
                  d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
            </div>
            <span class="font-medium">Continue with Apple</span>
          </button>
        </div>

        <!-- Sign up link -->
        <div class="text-center">
          <span class="text-gray-400 text-sm">Already have an account? </span>
          <router-link to="/login"
            class="text-gray-300 hover:text-white transition-colors text-sm font-medium underline underline-offset-2">
            Sign in
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useOAuth } from '@/composables/useOAuth';
const { signupWithGoogle, signupWithGitHub } = useOAuth();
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
onMounted(async () => {
  // Check localStorage first (if you store user info there)
  const user = localStorage.getItem('user')
  if (user) {
    router.push('/dashboard')
    return
  }
})
</script>
