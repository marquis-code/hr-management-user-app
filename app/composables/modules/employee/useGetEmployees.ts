import { ref } from 'vue'
import { useApiFactory } from '@/composables/core/useApiFactory'

export const useGetEmployees = () => {
    const apiFactory = useApiFactory()
    const uiStore = useUiStore()
    const loading = ref(false)
    const employees = ref<any[]>([])

    const fetchEmployees = async (subsidiaryId?: string) => {
        loading.value = true
        try {
            const res = await apiFactory.employees.getEmployees(subsidiaryId)
            employees.value = res.data.items || res.data
        } catch (error: any) {
            uiStore.showToast(error?.response?.data?.message || 'Failed to fetch employees', 'error')
        } finally {
            loading.value = false
        }
    }

    return { loading, employees, fetchEmployees }
}
