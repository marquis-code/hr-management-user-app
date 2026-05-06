export const authFactory = (api: any) => ({
    login: (credentials: any) => {
        return api.post('/auth/login', credentials)
    },

    register: (data: any) => {
        return api.post('/auth/register', data)
    },

    forgotPassword: (email: string) => {
        return api.post('/auth/forgot-password', { email })
    },

    resetPassword: (data: any) => {
        return api.post('/auth/reset-password', data)
    },

    getProfile: () => {
        return api.get('/auth/profile')
    },

    updateProfile: (data: any) => {
        return api.patch('/auth/profile', data)
    },

    changePassword: (data: any) => {
        return api.post('/auth/change-password', data)
    }
})
