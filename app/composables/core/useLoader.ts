import { ref } from 'vue'

export const useLoader = () => {
    const isLoading = ref(false)
    const loadingMessage = ref('')

    const startLoading = (message = 'Processing...') => {
        isLoading.value = true
        loadingMessage.value = message
    }

    const stopLoading = () => {
        isLoading.value = false
        loadingMessage.value = ''
    }

    return {
        isLoading,
        loadingMessage,
        startLoading,
        stopLoading
    }
}
