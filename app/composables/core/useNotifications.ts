import { ref, onMounted, onUnmounted } from 'vue'
import { io, Socket } from 'socket.io-client'
import { useUser } from '@/composables/modules/auth/user'

export const useNotifications = () => {
    const notifications = ref<any[]>([])
    const socket = ref<Socket | null>(null)
    const { user, token } = useUser()

    const initSocket = () => {
        if (!user.value || !token.value) return

        const config = useRuntimeConfig()
        const socketUrl = config.public.apiBase.replace('/api', '')

        socket.value = io(`${socketUrl}/notifications`, {
            query: {
                userId: user.value.id,
                token: token.value
            }
        })

        socket.value.on('connect', () => {
            console.log('Connected to notifications gateway')
        })

        socket.value.on('notification', (notification: any) => {
            notifications.value.unshift(notification)
            // You could trigger a toast here
        })

        socket.value.on('disconnect', () => {
            console.log('Disconnected from notifications gateway')
        })
    }

    const fetchNotifications = async () => {
        // Fetch from API
        try {
            const { $api } = useNuxtApp()
            const res: any = await $api.get('/notifications')
            notifications.value = res.data
        } catch (error) {
            console.error('Failed to fetch notifications', error)
        }
    }

    onMounted(() => {
        if (typeof window !== 'undefined') {
            initSocket()
            fetchNotifications()
        }
    })

    onUnmounted(() => {
        if (socket.value) {
            socket.value.disconnect()
        }
    })

    return {
        notifications,
        fetchNotifications
    }
}
