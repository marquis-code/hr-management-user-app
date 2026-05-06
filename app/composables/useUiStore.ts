export const useUiStore = () => {
    const toasts = useState('ui_toasts', () => [] as { id: number; message: string; type: 'success' | 'error' | 'warning' | 'info'; title?: string }[])
    const modal = useState('ui_modal', () => ({
        show: false,
        title: '',
        message: '',
        type: 'info' as 'success' | 'error' | 'warning' | 'info',
        confirmText: 'Confirm',
        cancelText: 'Cancel',
        onConfirm: null as (() => void) | null,
    }))

    const showToast = (message: string, type: 'success' | 'error' | 'warning' | 'info' = 'success', title?: string) => {
        const id = Date.now()
        toasts.value.push({ id, message, type, title })
        setTimeout(() => {
            removeToast(id)
        }, 5000)
    }

    const removeToast = (id: number) => {
        toasts.value = toasts.value.filter(t => t.id !== id)
    }

    const showAlert = (title: string, message: string, type: 'success' | 'error' | 'warning' | 'info' = 'info') => {
        modal.value = {
            show: true,
            title,
            message,
            type,
            confirmText: 'Acknowledge',
            cancelText: 'Cancel',
            onConfirm: null
        }
    }

    const showConfirm = (options: {
        title: string,
        message: string,
        confirmText?: string,
        cancelText?: string,
        type?: 'success' | 'error' | 'warning' | 'info',
        onConfirm: () => void
    }) => {
        modal.value = {
            show: true,
            title: options.title,
            message: options.message,
            type: options.type || 'warning',
            confirmText: options.confirmText || 'Confirm',
            cancelText: options.cancelText || 'Cancel',
            onConfirm: options.onConfirm
        }
    }

    const closeModal = () => {
        modal.value.show = false
    }

    return {
        toasts,
        modal,
        showToast,
        removeToast,
        showAlert,
        showConfirm,
        closeModal
    }
}
