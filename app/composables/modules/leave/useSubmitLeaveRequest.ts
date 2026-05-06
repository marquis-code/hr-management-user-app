import { ref } from 'vue'
import { leave_api } from '@/api_factory/modules/leave'
import { useCustomToast } from '@/composables/core/useCustomToast'

export const useSubmitLeaveRequest = () => {
    const loading = ref(false)
    const { showToast } = useCustomToast()

    const submitRequest = async (payload: any) => {
        loading.value = true
        try {
            await leave_api.submitRequest(payload)
            showToast({
                title: 'Success',
                message: 'Leave request submitted successfully',
                toastType: 'success'
            })
            return { success: true }
        } catch (error: any) {
            showToast({
                title: 'Error',
                message: error?.response?.data?.message || 'Failed to submit leave request',
                toastType: 'error'
            })
            return { success: false, error }
        } finally {
            loading.value = false
        }
    }

    return { loading, submitRequest }
}
