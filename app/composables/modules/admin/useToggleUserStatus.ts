import { ref } from 'vue'
import { useApiFactory } from "@/composables/core/useApiFactory"
import { useCustomToast } from "@/composables/core/useCustomToast"
import { useLoader } from "@/composables/core/useLoader"

export const useToggleUserStatus = () => {
    const apiFactory = useApiFactory()
    const loading = ref(false)
    const { showToast } = useCustomToast()
    const { startLoading, stopLoading } = useLoader()

    const toggleStatus = async (id: string) => {
        loading.value = true
        startLoading('Updating user account status...')
        try {
            const res = await apiFactory.admin.toggleUserStatus(id)
            showToast({
                title: 'Success',
                message: `Account status updated successfully`,
                toastType: 'success'
            })
            return res.data
        } catch (error: any) {
            showToast({
                title: 'Operation Failed',
                message: error?.response?.data?.message || 'Could not update user status',
                toastType: 'error'
            })
            throw error
        } finally {
            stopLoading()
            loading.value = false
        }
    }

    return { loading, toggleStatus }
}
