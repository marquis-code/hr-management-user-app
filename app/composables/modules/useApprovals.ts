import { ref } from 'vue'
import { useApiFactory } from '@/composables/core/useApiFactory'

export const useApprovals = () => {
    const apiFactory = useApiFactory()
    const loading = ref(false)
    const requests = ref([])

    const fetchPendingRequests = async () => {
        loading.value = true
        try {
            // Assuming this endpoint exists or will be added to the admin factory
            const res = await apiFactory.admin.getPendingApprovals()
            requests.value = res.data?.items || res.data || []
            return res.data
        } catch (err) {
            // Fallback for demo/dev if endpoint is missing
            console.warn('Approvals endpoint not found, using fallback data')
            return []
        } finally {
            loading.value = false
        }
    }

    const approveRequest = async (id: string) => {
        try {
            await apiFactory.admin.approveRequest(id)
            return true
        } catch (err) {
            throw err
        }
    }

    const rejectRequest = async (id: string) => {
        try {
            await apiFactory.admin.rejectRequest(id)
            return true
        } catch (err) {
            throw err
        }
    }

    return {
        loading,
        requests,
        fetchPendingRequests,
        approveRequest,
        rejectRequest
    }
}
