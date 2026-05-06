<template>
  <div class="min-h-screen bg-white flex font-sans overflow-hidden">
    <!-- Left Side: Form -->
    <div class="w-full lg:w-1/2 flex flex-col justify-center p-8 lg:p-24 relative z-10 bg-white">
      <div class="max-w-md w-full mx-auto space-y-12">
        <div class="flex flex-col space-y-6">
          <div class="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center">
              <ShieldCheckIcon class="w-8 h-8 text-white" />
          </div>
          <div class="space-y-2">
            <h2 class="text-4xl font-bold text-gray-900 leading-none tracking-tight">Forgot Password</h2>
            <p class="text-sm text-gray-400 font-bold uppercase tracking-widest">Enter your email to reset your account</p>
          </div>
        </div>

        <form @submit.prevent="handleRequest" class="space-y-10">
          <div class="space-y-6">
            <UiBaseInput 
              label="Email Address" 
              placeholder="admin@capitalfield.com" 
              v-model="email"
              type="email"
              :icon="MailIcon"
              required
            />
          </div>

          <UiBaseButton 
              type="submit" 
              block 
              size="lg" 
              :disabled="isLoading"
          >
            <span v-if="!isLoading">Send Reset Link</span>
            <Loader2Icon v-else class="w-5 h-5 animate-spin" />
          </UiBaseButton>

          <div class="text-center">
              <NuxtLink to="/login" class="text-sm font-bold text-gray-400 uppercase tracking-widest hover:text-primary transition-colors">
                  Back to Login
              </NuxtLink>
          </div>
        </form>

        <div class="pt-12 border-t border-gray-50">
            <p class="text-sm text-gray-400 leading-relaxed font-semibold uppercase tracking-widest">
              Check your email for a link to reset your password.
            </p>
        </div>
      </div>
    </div>

    <!-- Right Side: Fixed Visual -->
    <div class="hidden lg:block lg:w-1/2 relative bg-gray-50 border-l border-gray-100">
        <div class="absolute inset-0 z-0">
            <img 
                src="/img/hr_team.png" 
                class="w-full h-full object-cover"
                alt="Capital Field HR Team"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent"></div>
        </div>
        <div class="absolute bottom-24 left-24 right-24 space-y-6 z-10">
            <div class="w-20 h-1.5 bg-secondary rounded-full"></div>
            <h3 class="text-5xl font-bold text-white leading-tight tracking-tight">Secure Account Recovery.</h3>
            <p class="text-sm text-white/80 font-medium leading-relaxed max-w-md">
                We use multi-factor authentication and enterprise-grade encryption to ensure your corporate recovery process is safe and seamless.
            </p>
        </div>
    </div>
  </div>
</template>

<script setup>
import { MailIcon, Loader2Icon, ShieldCheckIcon } from 'lucide-vue-next'
import { useForgotPassword } from '@/composables/modules/auth/useForgotPassword'

definePageMeta({
  layout: false
})

const { forgotPassword, loading: isLoading } = useForgotPassword()
const email = ref('')

const handleRequest = async () => {
  await forgotPassword(email.value)
}
</script>
