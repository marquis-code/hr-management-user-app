import { ref } from 'vue'
import { useApiFactory } from '@/composables/core/useApiFactory'

export const useForgotPassword = () => {
    const apiFactory = useApiFactory()
    const loading = ref(false)
    const uiStore = useUiStore()

    const forgotPassword = async (email: string) => {
        loading.value = true
        try {
            await apiFactory.auth.forgotPassword(email)
            uiStore.showToast('We have sent a secure password reset link to your email address. Please check your inbox.', 'success', 'Recovery Link Sent')
            return { success: true }
        } catch (error: any) {
            const msg = error?.response?.data?.message || "We couldn't process your request right now. Please verify your email and try again."
            uiStore.showToast(msg, 'error', 'Request Failed')
            return { success: false, error }
        } finally {
            loading.value = false
        }
    }

    return { forgotPassword, loading }
}
