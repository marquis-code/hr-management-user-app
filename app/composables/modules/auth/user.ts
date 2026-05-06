import { ref, computed } from 'vue'

export const useUser = () => {
    const user = useState<any>('user', () => {
        if (typeof window !== 'undefined') {
            try {
                const saved = localStorage.getItem('cf_user')
                return saved && saved !== 'undefined' ? JSON.parse(saved) : null
            } catch {
                return null
            }
        }
        return null
    })

    const token = useState<string | null>('token', () => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('cf_token')
        }
        return null
    })

    const isAuthenticated = computed(() => !!token.value)

    const setUser = (userData: any) => {
        user.value = userData
        if (typeof window !== 'undefined') {
            localStorage.setItem('cf_user', JSON.stringify(userData))
        }
    }

    const setToken = (newToken: string) => {
        token.value = newToken
        if (typeof window !== 'undefined') {
            localStorage.setItem('cf_token', newToken)
        }
    }

    const logOut = () => {
        user.value = null
        token.value = null
        if (typeof window !== 'undefined') {
            localStorage.removeItem('cf_token')
            localStorage.removeItem('cf_user')
            localStorage.removeItem('cf_refresh')
            window.location.href = '/login'
        }
    }

    return {
        user,
        token,
        isAuthenticated,
        setUser,
        setToken,
        logOut
    }
}
