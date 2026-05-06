import { ref } from 'vue'
import { useApiFactory } from "@/composables/core/useApiFactory"
import { useCustomToast } from "@/composables/core/useCustomToast"

export const useGetUsers = () => {
    const apiFactory = useApiFactory()
    const loading = ref(false)
    const users = ref<any[]>([])
    const { showToast } = useCustomToast()

    const fetchUsers = async () => {
        loading.value = true
        try {
            const res = await apiFactory.admin.getAllUsers()
            users.value = res.data?.items || res.data || []
        } catch (error: any) {
            showToast({
                title: 'Error',
                message: error?.response?.data?.message || 'Failed to fetch users',
                toastType: 'error'
            })
        } finally {
            loading.value = false
        }
    }

    return { loading, users, fetchUsers }
}
