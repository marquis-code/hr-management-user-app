<template>
  <div class="h-screen bg-[#FDFDFF] flex font-sans overflow-hidden">
    <!-- Left Side: Form (Scrollable) -->
    <div class="w-full lg:w-1/2 flex flex-col justify-center p-8 lg:p-24 relative z-10 bg-white overflow-y-auto h-full">
      <div class="max-w-md w-full mx-auto">
        
        <!-- Header & Logo -->
        <div class="flex flex-col space-y-10 mb-12">
          <NuxtLink to="/" class="flex items-center space-x-3 group w-fit">
            <div class="w-12 h-12 bg-primary rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
                <ShieldCheckIcon class="h-7 w-7 text-white" />
            </div>
            <div class="flex flex-col">
               <span class="text-xl font-bold tracking-tight text-gray-900 leading-none">Capital Field</span>
               <span class="text-sm font-semibold text-primary mt-1">HR Management</span>
            </div>
          </NuxtLink>
        </div>

        <Transition name="fade" mode="out-in">
          <!-- Step 1: Credentials -->
          <div v-if="step === 'credentials'" key="credentials" class="space-y-10">
            <div class="space-y-2">
              <h2 class="text-4xl font-bold text-gray-900 tracking-tight">Welcome back</h2>
              <p class="text-base text-gray-500 font-medium">Choose your access level and sign in to your account.</p>
            </div>

            <!-- Login Type Toggle -->
            <div class="flex p-1 bg-gray-50 rounded-2xl">
              <button 
                @click="loginType = 'staff'" 
                :class="[
                  'flex-1 py-3 text-sm font-bold rounded-xl transition-all',
                  loginType === 'staff' ? 'bg-white text-primary' : 'text-gray-400 hover:text-gray-600'
                ]"
              >
                Member Access
              </button>
              <button 
                @click="loginType = 'admin'" 
                :class="[
                  'flex-1 py-3 text-sm font-bold rounded-xl transition-all',
                  loginType === 'admin' ? 'bg-white text-primary' : 'text-gray-400 hover:text-gray-600'
                ]"
              >
                HR Admin
              </button>
            </div>

            <form @submit.prevent="handleLogin" class="space-y-8">
              <div class="space-y-6">
                <UiBaseInput 
                  label="Email address" 
                  placeholder="e.g. name@capitalfield.com" 
                  v-model="email"
                  :icon="MailIcon"
                  required
                />
                <div class="space-y-1">
                  <UiBaseInput 
                    label="Password" 
                    type="password" 
                    placeholder="••••••••" 
                    v-model="password"
                     :icon="LockIcon"
                    required
                  />
                  <div class="flex justify-end px-1 pt-1">
                      <NuxtLink to="/auth/forgot-password" class="text-sm font-semibold text-primary hover:text-primary-dark transition-colors">Forgot password?</NuxtLink>
                  </div>
                </div>
              </div>

              <div class="flex items-center space-x-3 px-1">
                <div class="relative flex items-center">
                    <input type="checkbox" id="remember" class="custom-checkbox">
                </div>
                <label for="remember" class="text-sm font-medium text-gray-600 cursor-pointer select-none">Remember me for 30 days</label>
              </div>

              <UiBaseButton 
                  type="submit" 
                  block 
                  size="md" 
                  :disabled="isLoading"
                  class="!bg-primary hover:!bg-primary-dark !border-none"
              >
                <span v-if="!isLoading" class="text-base text-white font-bold">Sign in as {{ loginType === 'staff' ? 'Member' : 'HR Admin' }}</span>
                <Loader2Icon v-else class="w-6 h-6 animate-spin text-white" />
              </UiBaseButton>
            </form>
          </div>

          <!-- Step 2: OTP -->
          <div v-else key="otp" class="space-y-10">
            <div class="space-y-2">
              <h2 class="text-4xl font-bold text-gray-900 tracking-tight">Security check</h2>
              <p class="text-base text-gray-500 font-medium leading-relaxed">
                We've sent a 6-digit verification code to your email. Enter it below to secure your {{ loginType }} session.
              </p>
            </div>

            <div class="py-4">
              <UiOtpInput v-model="otp" @complete="handleOtpComplete" />
            </div>

            <div class="flex flex-col space-y-4">
              <UiBaseButton 
                  @click="handleOtpComplete" 
                  block 
                  size="lg" 
                  :disabled="isLoading || otp.length < 6"
                  class="!bg-primary hover:!bg-primary-dark !border-none"
              >
                <span v-if="!isLoading" class="text-base text-white font-bold">Verify & Access</span>
                <Loader2Icon v-else class="w-6 h-6 animate-spin text-white" />
              </UiBaseButton>
              
              <div class="flex items-center justify-center space-x-2 text-sm">
                <span class="text-gray-400">Didn't get a code?</span>
                <button @click="handleLogin" class="font-bold text-primary hover:text-primary-dark transition-colors">Resend</button>
              </div>

              <button @click="step = 'credentials'" class="text-sm font-semibold text-gray-400 hover:text-gray-600 transition-colors mx-auto pt-4">
                Back to credentials
              </button>
            </div>
          </div>
        </Transition>

        <div class="pt-10 mt-10 border-t border-gray-50">
            <p class="text-sm text-gray-400 leading-relaxed font-medium">
              Private platform. Secure access for Capital Field employees only. If you're having trouble, please contact <a href="#" class="text-primary hover:underline font-semibold">IT Support</a>.
            </p>
        </div>
      </div>
    </div>

    <!-- Right Side: Fixed Visual -->
    <div class="hidden lg:block lg:w-1/2 relative overflow-hidden bg-primary h-full">
        <div class="absolute inset-0">
            <img 
                src="/img/hr_team.png" 
                class="w-full h-full object-cover opacity-90 scale-105"
                alt="Capital Field Team"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent"></div>
        </div>
        
        <div class="absolute bottom-20 left-20 right-20 space-y-6 z-20">
            <div class="w-16 h-1.5 bg-secondary rounded-full"></div>
            <div class="space-y-4">
                <h3 class="text-5xl font-bold text-white tracking-tight leading-tight">Workforce Excellence for Africa</h3>
                <p class="text-xl text-white/90 font-medium leading-relaxed max-w-lg">
                    Empowering Capital Field teams with modern management and intuitive governance tools.
                </p>
            </div>
            <div class="flex items-center space-x-4 pt-4">
                <div class="flex -space-x-3">
                    <div v-for="i in 4" :key="i" class="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                        <img :src="`/img/avatar_${i}.png`" class="w-full h-full object-cover" />
                    </div>
                </div>
                <p class="text-sm font-bold text-white/80 tracking-wide">Trusted by 500+ employees</p>
            </div>
        </div>
    </div>
  </div>
</template>

<script setup>
import { Loader2Icon, MailIcon, LockIcon, ShieldCheckIcon } from 'lucide-vue-next'
import { useLogin } from '@/composables/modules/auth/useLogin'

definePageMeta({
  layout: false
})

const { login, verifyOtp, loading: isLoading } = useLogin()
const email = ref('')
const password = ref('')
const otp = ref('')
const step = ref('credentials') // credentials or otp
const loginType = ref('staff') // staff or admin

const handleLogin = async () => {
  const res = await login({
    email: email.value,
    password: password.value,
    type: loginType.value
  })
  
  if (res.success && res.requiresOtp) {
    step.value = 'otp'
  }
}

const handleOtpComplete = async () => {
  if (otp.value.length < 6) return
  
  await verifyOtp({
    email: email.value,
    password: password.value,
    otp: otp.value,
    type: loginType.value
  })
}
</script>

<style scoped>
.custom-checkbox {
    @apply w-5 h-5 rounded-md border-gray-200 text-primary focus:ring-primary-light/20 cursor-pointer accent-primary transition-all;
}

.fade-enter-active, .fade-leave-active {
  transition: all 0.3s ease;
}
.fade-enter-from {
  opacity: 0;
  transform: translateX(10px);
}
.fade-leave-to {
  opacity: 0;
  transform: translateX(-10px);
}
</style>


