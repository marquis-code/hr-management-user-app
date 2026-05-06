import { ref } from 'vue'
import { useApiFactory } from "@/composables/core/useApiFactory"
import { useCustomToast } from "@/composables/core/useCustomToast"

export const useGetLeaveRequests = () => {
    const apiFactory = useApiFactory()
    const loading = ref(false)
    const requests = ref<any[]>([])
    const { showToast } = useCustomToast()

    const fetchRequests = async () => {
        loading.value = true
        try {
            const res = await apiFactory.leave.getLeaveRequests()
            requests.value = res.data?.items || res.data || []
        } catch (error: any) {
            showToast({
                title: 'Error',
                message: error?.response?.data?.message || 'Failed to fetch leave requests',
                toastType: 'error'
            })
        } finally {
            loading.value = false
        }
    }

    return { loading, requests, fetchRequests }
}
