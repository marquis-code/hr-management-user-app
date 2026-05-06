export const notificationFactory = (api: any) => ({
    getNotifications: () => {
        return api.get('/notifications')
    },

    markAsRead: (id: string) => {
        return api.patch(`/notifications/${id}/read`)
    }
})
