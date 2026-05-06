import { ref } from 'vue'
import { useApiFactory } from '@/composables/core/useApiFactory'

export const useGetEmployee = () => {
    const apiFactory = useApiFactory()
    const uiStore = useUiStore()
    const loading = ref(false)
    const employee = ref<any>(null)

    const fetchEmployee = async (id: string) => {
        loading.value = true
        try {
            const res = await apiFactory.employees.getEmployeeById(id)
            employee.value = res.data
        } catch (error: any) {
            uiStore.showToast(error?.response?.data?.message || 'Failed to fetch employee details', 'error')
        } finally {
            loading.value = false
        }
    }

    return { loading, employee, fetchEmployee }
}
