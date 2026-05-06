import { ref } from 'vue'
import { useApiFactory } from "@/composables/core/useApiFactory"

export const useRecruitment = () => {
    const apiFactory = useApiFactory()
    const loading = ref(false)
    const pipeline = ref<any[]>([])
    const uiStore = useUiStore()

    const fetchPipeline = async () => {
        loading.value = true
        try {
            const res = await apiFactory.recruitment.getPipeline()
            pipeline.value = res.data || []
        } catch (error: any) {
            const msg = error?.response?.data?.message || "We couldn't load the recruitment pipeline at this moment. Please refresh the page."
            uiStore.showToast(msg, 'error', 'Pipeline Error')
        } finally {
            loading.value = false
        }
    }

    const updateStage = async (applicationId: string, stage: string) => {
        try {
            await apiFactory.recruitment.updateApplicationStage(applicationId, stage)
            uiStore.showToast("Candidate has been successfully moved to the new stage.", 'success', 'Stage Updated')
        } catch (error: any) {
            const msg = error?.response?.data?.message || "There was an issue moving the candidate. The pipeline state will be refreshed."
            uiStore.showToast(msg, 'error', 'Update Failed')
            // Refresh to sync state if failed
            await fetchPipeline()
        }
    }

    const addCandidate = async (data: any) => {
        loading.value = true
        try {
            await apiFactory.recruitment.addCandidate(data)
            uiStore.showToast("Candidate successfully registered and added to the pipeline.", 'success', 'Candidate Registered')
            await fetchPipeline()
        } catch (error: any) {
            const msg = error?.response?.data?.message || "We couldn't add the candidate. Please verify the information and try again."
            uiStore.showToast(msg, 'error', 'Registration Failed')
        } finally {
            loading.value = false
        }
    }

    const fetchJobs = async () => {
        try {
            const res = await apiFactory.recruitment.getPostings()
            return res.data || []
        } catch (error: any) {
            const msg = error?.response?.data?.message || "We couldn't fetch the active job postings. Some features may be limited."
            uiStore.showToast(msg, 'error', 'Fetch Jobs Failed')
            return []
        }
    }

    return { loading, pipeline, fetchPipeline, updateStage, addCandidate, fetchJobs }
}
