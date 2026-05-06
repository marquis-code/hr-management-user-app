import { ref } from 'vue'
import { useApiFactory } from "@/composables/core/useApiFactory"
import { useCustomToast } from '@/composables/core/useCustomToast'

export const useInduction = () => {
    const apiFactory = useApiFactory()
    const loading = ref(false)
    const programs = ref<any[]>([])
    const dashboardData = ref<any[]>([])
    const selectedProgram = ref<any>(null)
    const { showToast } = useCustomToast()

    const fetchPrograms = async () => {
        loading.value = true
        try {
            const res = await apiFactory.induction.getPrograms()
            programs.value = res.data?.items || res.data || []
        } catch (error: any) {
            showToast({
                title: 'Error',
                message: error?.response?.data?.message || 'Failed to fetch induction programs',
                toastType: 'error'
            })
        } finally {
            loading.value = false
        }
    }

    const fetchProgramDetails = async (id: string) => {
        loading.value = true
        try {
            const res = await apiFactory.induction.getProgramDetails(id)
            selectedProgram.value = res.data
        } catch (error: any) {
            showToast({
                title: 'Error',
                message: error?.response?.data?.message || 'Failed to fetch program details',
                toastType: 'error'
            })
        } finally {
            loading.value = false
        }
    }

    const createProgram = async (data: any) => {
        loading.value = true
        try {
            await apiFactory.induction.createProgram(data)
            showToast({
                title: 'Success',
                message: 'Induction program created successfully',
                toastType: 'success'
            })
            await fetchPrograms()
        } catch (error: any) {
            showToast({
                title: 'Error',
                message: error?.response?.data?.message || 'Failed to create induction program',
                toastType: 'error'
            })
        } finally {
            loading.value = false
        }
    }

    const updateProgram = async (id: string, data: any) => {
        loading.value = true
        try {
            await apiFactory.induction.updateProgram(id, data)
            showToast({
                title: 'Success',
                message: 'Program updated successfully',
                toastType: 'success'
            })
            await fetchProgramDetails(id)
        } catch (error: any) {
            showToast({
                title: 'Error',
                message: error?.response?.data?.message || 'Failed to update program',
                toastType: 'error'
            })
        } finally {
            loading.value = false
        }
    }

    const publishProgram = async (id: string) => {
        loading.value = true
        try {
            await apiFactory.induction.publishProgram(id)
            showToast({
                title: 'Success',
                message: 'Program published successfully',
                toastType: 'success'
            })
            await fetchPrograms()
        } catch (error: any) {
            showToast({
                title: 'Error',
                message: error?.response?.data?.message || 'Failed to publish program',
                toastType: 'error'
            })
        } finally {
            loading.value = false
        }
    }

    const deleteProgram = async (id: string) => {
        loading.value = true
        try {
            await apiFactory.induction.deleteProgram(id)
            showToast({
                title: 'Success',
                message: 'Program deleted successfully',
                toastType: 'success'
            })
            await fetchPrograms()
        } catch (error: any) {
            showToast({
                title: 'Error',
                message: error?.response?.data?.message || 'Failed to delete program',
                toastType: 'error'
            })
        } finally {
            loading.value = false
        }
    }

    const fetchDashboard = async () => {
        loading.value = true
        try {
            const res = await apiFactory.induction.getDashboard()
            dashboardData.value = res.data || []
        } catch (error: any) {
            showToast({
                title: 'Error',
                message: error?.response?.data?.message || 'Failed to fetch dashboard data',
                toastType: 'error'
            })
        } finally {
            loading.value = false
        }
    }

    const addModule = async (programId: string, data: any) => {
        try {
            await apiFactory.induction.addModule(programId, data)
            await fetchProgramDetails(programId)
        } catch (error: any) {
             showToast({ title: 'Error', message: 'Failed to add module', toastType: 'error' })
        }
    }

    const addLesson = async (moduleId: string, programId: string, data: any) => {
        try {
            await apiFactory.induction.addLesson(moduleId, data)
            await fetchProgramDetails(programId)
        } catch (error: any) {
             showToast({ title: 'Error', message: 'Failed to add lesson', toastType: 'error' })
        }
    }

    const addQuestion = async (moduleId: string, programId: string, data: any) => {
        try {
            await apiFactory.induction.addQuestion(moduleId, data)
            await fetchProgramDetails(programId)
        } catch (error: any) {
             showToast({ title: 'Error', message: 'Failed to add question', toastType: 'error' })
        }
    }

    return { 
        loading, 
        programs, 
        dashboardData, 
        selectedProgram, 
        fetchPrograms, 
        fetchProgramDetails, 
        createProgram, 
        updateProgram, 
        publishProgram, 
        deleteProgram, 
        fetchDashboard,
        addModule,
        addLesson,
        addQuestion
    }
}
