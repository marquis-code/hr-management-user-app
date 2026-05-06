import { ref } from 'vue'
import { useApiFactory } from "@/composables/core/useApiFactory"
import { useCustomToast } from "@/composables/core/useCustomToast"

export const useGetAuditLogs = () => {
    const apiFactory = useApiFactory()
    const loading = ref(false)
    const logs = ref<any[]>([])
    const { showToast } = useCustomToast()

    const getLogs = async (query: any = {}) => {
        loading.value = true
        try {
            const res = await apiFactory.admin.getAuditLogs()
            logs.value = res.data?.items || res.data || []
        } catch (error: any) {
            showToast({
                title: 'Audit Explorer Error',
                message: error?.response?.data?.message || 'Failed to retrieve system audit logs',
                toastType: 'error'
            })
        } finally {
            loading.value = false
        }
    }

    return { loading, logs, getLogs }
}
