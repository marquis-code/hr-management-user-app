import { ref } from 'vue'
import { useApiFactory } from "@/composables/core/useApiFactory"
import { useEmployees } from "@/composables/modules/employee/useEmployees"

export const usePayroll = () => {
    const apiFactory = useApiFactory()
    const { fetchSubsidiaries } = useEmployees()
    
    const loading = ref(false)
    const subsidiaries = ref<any[]>([])
    const periods = ref<any[]>([])

    const getSubsidiaries = async () => {
        try {
            const res = await fetchSubsidiaries()
            subsidiaries.value = res.data || []
        } catch (error) {
            console.error('Failed to fetch subsidiaries', error)
        }
    }

    const fetchPeriods = async () => {
        loading.value = true
        try {
            const res = await apiFactory.payroll.getPayrollPeriods()
            periods.value = res.data || []
        } finally {
            loading.value = false
        }
    }

    const initiatePayroll = async (data: any) => {
        loading.value = true
        try {
            const res = await apiFactory.payroll.initiatePayroll(data)
            return res.data
        } finally {
            loading.value = false
        }
    }

    return {
        loading,
        subsidiaries,
        periods,
        fetchSubsidiaries: getSubsidiaries,
        fetchPeriods,
        initiatePayroll
    }
}
