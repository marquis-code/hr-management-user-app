import { ref } from 'vue'
import { useApiFactory } from '@/composables/core/useApiFactory'

export const useEmployees = () => {
    const apiFactory = useApiFactory()
    const loading = ref(false)
    const creating = ref(false)
    const employees = ref([])
    const employee = ref(null)

    const fetchEmployees = async () => {
        loading.value = true
        try {
            const res = await apiFactory.employees.getEmployees()
            employees.value = res.data?.items || res.data || []
            return res.data
        } catch (err) {
            throw err
        } finally {
            loading.value = false
        }
    }

    const fetchEmployeeById = async (id: string) => {
        loading.value = true
        try {
            const res = await apiFactory.employees.getEmployeeById(id)
            employee.value = res.data
            return res.data
        } catch (err) {
            throw err
        } finally {
            loading.value = false
        }
    }

    const createEmployee = async (data: any) => {
        creating.value = true
        try {
            const res = await apiFactory.employees.createEmployee(data)
            return res.data
        } catch (err) {
            throw err
        } finally {
            creating.value = false
        }
    }

    const bulkImportEmployees = async (records: any[]) => {
        loading.value = true
        try {
            const res = await apiFactory.employees.bulkImportEmployees(records)
            return res.data
        } catch (err) {
            throw err
        } finally {
            loading.value = false
        }
    }

    const exportEmployees = async () => {
        try {
            const res = await apiFactory.employees.exportEmployees()
            return res.data?.items || res.data || []
        } catch (err) {
            throw err
        }
    }

    const fetchDepartments = async () => {
        try {
            const res = await apiFactory.employees.getDepartments()
            return res.data?.items || res.data || []
        } catch (err) {
            throw err
        }
    }

    const fetchPositions = async () => {
        try {
            const res = await apiFactory.employees.getPositions()
            return res.data?.items || res.data || []
        } catch (err) {
            throw err
        }
    }

    const deleteEmployee = async (id: string) => {
        loading.value = true
        try {
            await apiFactory.employees.deleteEmployee(id)
        } catch (err) {
            throw err
        } finally {
            loading.value = false
        }
    }

    const fetchSubsidiaries = async () => {
        loading.value = true
        try {
            const res = await apiFactory.employees.getSubsidiaries()
            return res
        } catch (err) {
            throw err
        } finally {
            loading.value = false
        }
    }

    return {
        loading,
        creating,
        employees,
        employee,
        fetchEmployees,
        fetchEmployeeById,
        createEmployee,
        bulkImportEmployees,
        exportEmployees,
        fetchDepartments,
        fetchPositions,
        deleteEmployee,
        fetchSubsidiaries
    }
}
