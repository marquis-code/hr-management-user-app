import { ref } from 'vue'
import { useApiFactory } from "@/composables/core/useApiFactory"
import { useCustomToast } from '@/composables/core/useCustomToast'

export const useGetLeaveBalances = () => {
    const apiFactory = useApiFactory()
    const loading = ref(false)
    const balances = ref<any[]>([])
    const { showToast } = useCustomToast()

    const fetchBalances = async () => {
        loading.value = true
        try {
            const res = await apiFactory.leave.getBalances()
            balances.value = res.data?.items || res.data || []
        } catch (error: any) {
            showToast({
                title: 'Error',
                message: error?.response?.data?.message || 'Failed to fetch leave balances',
                toastType: 'error'
            })
        } finally {
            loading.value = false
        }
    }

    return { loading, balances, fetchBalances }
}
