export const adminFactory = (api: any) => ({
    getStats: () => {
        return api.get('/admin/stats')
    },

    getAuditLogs: () => {
        return api.get('/admin/audit-logs')
    },

    getAllUsers: () => {
        return api.get('/admin/users')
    },

    toggleUserStatus: (userId: string) => {
        return api.patch(`/admin/users/${userId}/toggle`)
    },

    // Role Management
    getRoles: () => {
        return api.get('/admin/roles')
    },

    createRole: (data: any) => {
        return api.post('/admin/roles', data)
    },

    updateRole: (id: string, data: any) => {
        return api.patch(`/admin/roles/${id}`, data)
    },

    // Permission Management
    getPermissions: () => {
        return api.get('/admin/permissions')
    },

    createPermission: (data: any) => {
        return api.post('/admin/permissions', data)
    },

    assignPermissions: (roleId: string, data: { permissionIds: string[] }) => {
        return api.post(`/admin/roles/${roleId}/assign-permissions`, data)
    },

    assignRoleToUser: (userId: string, data: { roleId: string }) => {
        return api.post(`/admin/users/${userId}/assign-role`, data)
    }
})
