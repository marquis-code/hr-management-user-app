export const payrollFactory = (api: any) => ({
    getPayrollPeriods: () => {
        return api.get('/payroll/periods')
    },

    initiatePayroll: (data: any) => {
        return api.post('/payroll/initiate', data)
    },

    getPayrollSummary: (periodId: string) => {
        return api.get(`/payroll/summary/${periodId}`)
    },

    getEmployeePayslip: (employeeId: string, periodId: string) => {
        return api.get(`/payroll/payslip/${employeeId}/${periodId}`)
    },

    processPayroll: (periodId: string) => {
        return api.post(`/payroll/process/${periodId}`)
    },

    // Salary Grades
    getSalaryGrades: () => {
        return api.get('/payroll/salary-grades')
    },

    bulkImportSalaryGrades: (records: any[]) => {
        return api.post('/payroll/salary-grades/bulk-import', { records })
    },

    exportSalaryGrades: () => {
        return api.get('/payroll/salary-grades/export')
    },

    // Tax Brackets
    getTaxBrackets: () => {
        return api.get('/payroll/tax-brackets')
    },

    bulkImportTaxBrackets: (records: any[]) => {
        return api.post('/payroll/tax-brackets/bulk-import', { records })
    },

    exportTaxBrackets: () => {
        return api.get('/payroll/tax-brackets/export')
    }
})
