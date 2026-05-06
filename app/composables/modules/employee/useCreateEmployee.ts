import { ref } from 'vue'
import { employees_api } from '@/api_factory/modules/employees'
import { useCustomToast } from '@/composables/core/useCustomToast'

export const useCreateEmployee = () => {
    const loading = ref(false)
    const { showToast } = useCustomToast()

    const createEmployee = async (payload: any) => {
        loading.value = true
        try {
            await employees_api.createEmployee(payload)
            showToast({
                title: 'Success',
                message: 'Employee created successfully',
                toastType: 'success'
            })
            return { success: true }
        } catch (error: any) {
            showToast({
                title: 'Error',
                message: error?.response?.data?.message || 'Failed to create employee',
                toastType: 'error'
            })
            return { success: false, error }
        } finally {
            loading.value = false
        }
    }

    return { loading, createEmployee }
}
