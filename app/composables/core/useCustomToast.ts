import { ref } from 'vue'

export const useCustomToast = () => {
    const showToast = (options: {
        title: string,
        message: string,
        toastType: 'success' | 'error' | 'warning' | 'info',
        duration?: number
    }) => {
        // In a real app, this would trigger a global toast component/state
        console.log(`[TOAST ${options.toastType.toUpperCase()}]: ${options.title} - ${options.message}`)
        // If using a library like vue-toastification or custom UI:
        // toast[options.toastType](options.message)
    }

    return { showToast }
}
