export const employeesFactory = (api: any) => ({
    getEmployees: (subsidiaryId?: string) => {
        const url = subsidiaryId ? `/employees?subsidiaryId=${subsidiaryId}` : '/employees'
        return api.get(url)
    },

    getSubsidiaries: () => {
        return api.get('/employees/subsidiaries')
    },

    getEmployeeById: (id: string) => {
        return api.get(`/employees/${id}`)
    },

    createEmployee: (payload: any) => {
        return api.post('/employees', payload)
    },

    updateEmployee: (id: string, payload: any) => {
        return api.patch(`/employees/${id}`, payload)
    },

    deleteEmployee: (id: string) => {
        return api.delete(`/employees/${id}`)
    },

    // Bulk Import
    bulkImportEmployees: (records: any[]) => {
        return api.post('/employees/bulk-import', { records })
    },

    bulkImportDepartments: (records: any[]) => {
        return api.post('/employees/departments/bulk-import', { records })
    },

    bulkImportPositions: (records: any[]) => {
        return api.post('/employees/positions/bulk-import', { records })
    },

    // Export
    exportEmployees: () => {
        return api.get('/employees/export')
    },

    exportDepartments: () => {
        return api.get('/employees/departments/export')
    },

    exportPositions: () => {
        return api.get('/employees/positions/export')
    },

    // Departments & Positions
    getDepartments: () => {
        return api.get('/employees/departments')
    },

    createDepartment: (payload: any) => {
        return api.post('/employees/departments', payload)
    },

    getPositions: () => {
        return api.get('/employees/positions')
    },

    createPosition: (payload: any) => {
        return api.post('/employees/positions', payload)
    }
})
