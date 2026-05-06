import { ref } from 'vue'
import { useApiFactory } from '@/composables/core/useApiFactory'

export const useResetPassword = () => {
    const apiFactory = useApiFactory()
    const loading = ref(false)
    const uiStore = useUiStore()

    const resetPassword = async (data: any) => {
        loading.value = true
        try {
            await apiFactory.auth.resetPassword(data)
            uiStore.showToast('Your account security has been updated successfully. You can now sign in with your new password.', 'success', 'Password Updated')
            navigateTo('/login')
            return { success: true }
        } catch (error: any) {
            const msg = error?.response?.data?.message || "Something went wrong while updating your password. Please try again or contact support."
            uiStore.showToast(msg, 'error', 'Update Failed')
            return { success: false, error }
        } finally {
            loading.value = false
        }
    }

    return { resetPassword, loading }
}
