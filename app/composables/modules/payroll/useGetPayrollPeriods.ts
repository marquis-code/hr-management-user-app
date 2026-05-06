import { ref } from 'vue'
import { useApiFactory } from "@/composables/core/useApiFactory"
import { useCustomToast } from '@/composables/core/useCustomToast'

export const useGetPayrollPeriods = () => {
    const apiFactory = useApiFactory()
    const loading = ref(false)
    const periods = ref<any[]>([])
    const { showToast } = useCustomToast()

    const fetchPeriods = async (subsidiaryId?: string) => {
        loading.value = true
        try {
            const res = await apiFactory.payroll.getPayrollRecords(subsidiaryId)
            periods.value = res.data?.items || res.data || []
        } catch (error: any) {
            showToast({
                title: 'Error',
                message: error?.response?.data?.message || 'Failed to fetch payroll periods',
                toastType: 'error'
            })
        } finally {
            loading.value = false
        }
    }

    return { loading, periods, fetchPeriods }
}
