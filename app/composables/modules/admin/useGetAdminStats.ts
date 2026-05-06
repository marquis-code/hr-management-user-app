import { ref } from 'vue'
import { useApiFactory } from "@/composables/core/useApiFactory"
import { useCustomToast } from "@/composables/core/useCustomToast"

export const useGetAdminStats = () => {
    const apiFactory = useApiFactory()
    const loading = ref(false)
    const stats = ref<any>(null)
    const { showToast } = useCustomToast()

    const getStats = async () => {
        loading.value = true
        try {
            const res = await apiFactory.admin.getStats()
            stats.value = res.data
        } catch (error: any) {
            showToast({
                title: 'Error',
                message: error?.response?.data?.message || 'Failed to fetch admin statistics',
                toastType: 'error'
            })
        } finally {
            loading.value = false
        }
    }

    return { loading, stats, getStats }
}
