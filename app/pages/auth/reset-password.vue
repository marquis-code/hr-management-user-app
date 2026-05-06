<template>
  <div class="min-h-screen bg-white flex font-sans overflow-hidden">
    <!-- Left Side: Form -->
    <div class="w-full lg:w-1/2 flex flex-col justify-center p-8 lg:p-24 relative z-10 bg-white">
      <div class="max-w-md w-full mx-auto space-y-12">
        <div class="flex flex-col space-y-6">
          <div class="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center">
              <KeyIcon class="w-8 h-8 text-white" />
          </div>
          <div class="space-y-2">
            <h2 class="text-4xl font-bold text-gray-900 leading-none tracking-tight">Set New Password</h2>
            <p class="text-sm text-gray-400 font-bold uppercase tracking-widest">Update your account security</p>
          </div>
        </div>

        <form @submit.prevent="handleReset" class="space-y-10">
          <div class="space-y-6">
            <UiBaseInput 
              label="New Password" 
              placeholder="••••••••" 
              v-model="password"
              type="password"
              :icon="LockIcon"
              required
            />
            <UiBaseInput 
              label="Confirm New Password" 
              placeholder="••••••••" 
              v-model="confirmPassword"
              type="password"
              :icon="ShieldCheckIcon"
              required
            />
          </div>

          <UiBaseButton 
              type="submit" 
              block 
              size="lg" 
              :disabled="isLoading"
          >
            <span v-if="!isLoading">Update Password</span>
            <Loader2Icon v-else class="w-5 h-5 animate-spin" />
          </UiBaseButton>
        </form>

        <div class="pt-12 border-t border-gray-50">
            <p class="text-sm text-gray-400 leading-relaxed font-semibold uppercase tracking-widest">
              Ensure your password is strong to protect your account.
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
            <h3 class="text-5xl font-bold text-white leading-tight tracking-tight">Account Safety First.</h3>
            <p class="text-sm text-white/80 font-medium leading-relaxed max-w-md">
                Your security is our priority. We use industry-standard encryption for all credentials and monitor for suspicious activity 24/7.
            </p>
        </div>
    </div>
  </div>
</template>

<script setup>
import { LockIcon, Loader2Icon, KeyIcon, ShieldCheckIcon } from 'lucide-vue-next'
import { useResetPassword } from '@/composables/modules/auth/useResetPassword'

definePageMeta({
  layout: false
})

const route = useRoute()
const uiStore = useUiStore()
const { resetPassword, loading: isLoading } = useResetPassword()

const password = ref('')
const confirmPassword = ref('')

const handleReset = async () => {
  if (password.value !== confirmPassword.value) {
    uiStore.showToast('Passwords do not match', 'error')
    return
  }

  const token = route.query.token
  if (!token) {
    uiStore.showToast('Invalid or missing reset token', 'error')
    return
  }

  await resetPassword({
    token,
    newPassword: password.value
  })
}
</script>
