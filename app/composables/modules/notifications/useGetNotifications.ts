import { ref } from 'vue'
import { useApiFactory } from "@/composables/core/useApiFactory"
import { useCustomToast } from "@/composables/core/useCustomToast"

export const useGetNotifications = () => {
    const apiFactory = useApiFactory()
    const loading = ref(false)
    const notifications = ref<any[]>([])
    const { showToast } = useCustomToast()

    const fetchNotifications = async () => {
        loading.value = true
        try {
            const res = await apiFactory.notifications.getNotifications()
            notifications.value = res.data?.items || res.data || []
        } catch (error: any) {
            showToast({
                title: 'Error',
                message: error?.response?.data?.message || 'Failed to fetch notifications',
                toastType: 'error'
            })
        } finally {
            loading.value = false
        }
    }

    const markAsRead = async (id: string) => {
        try {
            await apiFactory.notifications.markAsRead(id)
            notifications.value = notifications.value.map(n => 
                n.id === id ? { ...n, isRead: true } : n
            )
        } catch (error) {}
    }

    return { loading, notifications, fetchNotifications, markAsRead }
}
