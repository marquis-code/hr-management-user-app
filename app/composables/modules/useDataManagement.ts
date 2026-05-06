import { ref } from 'vue'
import { useApiFactory } from '@/composables/core/useApiFactory'

export const useDataManagement = () => {
    const apiFactory = useApiFactory()
    const loading = ref(false)

    const bulkImport = async (sectionId: string, records: any[]) => {
        loading.value = true
        try {
            let res
            switch (sectionId) {
                case 'departments':
                    res = await apiFactory.employees.bulkImportDepartments(records)
                    break
                case 'positions':
                    res = await apiFactory.employees.bulkImportPositions(records)
                    break
                case 'salary-grades':
                    res = await apiFactory.payroll.bulkImportSalaryGrades(records)
                    break
                case 'tax-brackets':
                    res = await apiFactory.payroll.bulkImportTaxBrackets(records)
                    break
                default:
                    throw new Error('Invalid section')
            }
            return res.data
        } catch (err) {
            throw err
        } finally {
            loading.value = false
        }
    }

    const exportData = async (sectionId: string) => {
        try {
            let res
            switch (sectionId) {
                case 'departments':
                    res = await apiFactory.employees.exportDepartments()
                    break
                case 'positions':
                    res = await apiFactory.employees.exportPositions()
                    break
                case 'salary-grades':
                    res = await apiFactory.payroll.exportSalaryGrades()
                    break
                case 'tax-brackets':
                    res = await apiFactory.payroll.exportTaxBrackets()
                    break
                default:
                    throw new Error('Invalid section')
            }
            return res.data?.items || res.data || []
        } catch (err) {
            throw err
        }
    }

    const createItem = async (sectionId: string, payload: any) => {
        loading.value = true
        try {
            let res
            switch (sectionId) {
                case 'departments':
                    res = await apiFactory.employees.createDepartment(payload)
                    break
                case 'positions':
                    res = await apiFactory.employees.createPosition(payload)
                    break
                case 'salary-grades':
                    // res = await apiFactory.payroll.createSalaryGrade(payload)
                    break
                default:
                    throw new Error('Creation not supported for this section')
            }
            return res?.data
        } finally {
            loading.value = false
        }
    }

    return {
        loading,
        bulkImport,
        exportData,
        createItem
    }
}
