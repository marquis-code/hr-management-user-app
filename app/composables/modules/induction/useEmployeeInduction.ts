import { ref } from 'vue'
import { useApiFactory } from "@/composables/core/useApiFactory"
import { useCustomToast } from '@/composables/core/useCustomToast'

export const useEmployeeInduction = () => {
    const apiFactory = useApiFactory()
    const loading = ref(false)
    const myInduction = ref<any>(null)
    const { showToast } = useCustomToast()

    const fetchMyInduction = async () => {
        loading.value = true
        try {
            const res = await apiFactory.induction.getMyInduction()
            myInduction.value = res.data
        } catch (error: any) {
            // Silence if no induction found
            if (error?.response?.status !== 404) {
                showToast({
                    title: 'Error',
                    message: error?.response?.data?.message || 'Failed to fetch your induction program',
                    toastType: 'error'
                })
            }
        } finally {
            loading.value = false
        }
    }

    const markAsWatched = async (lessonId: string) => {
        try {
            await apiFactory.induction.markWatched({ lessonId })
            await fetchMyInduction()
        } catch (error: any) {
            showToast({
                title: 'Error',
                message: 'Failed to sync video progress',
                toastType: 'error'
            })
        }
    }

    const submitAssessment = async (moduleId: string, answers: number[]) => {
        loading.value = true
        try {
            const res = await apiFactory.induction.submitAssessment({ moduleId, answers })
            await fetchMyInduction()
            return res.data
        } catch (error: any) {
            showToast({
                title: 'Assessment Failed',
                message: error?.response?.data?.message || 'Could not submit answers',
                toastType: 'error'
            })
        } finally {
            loading.value = false
        }
    }

    return { loading, myInduction, fetchMyInduction, markAsWatched, submitAssessment }
}
