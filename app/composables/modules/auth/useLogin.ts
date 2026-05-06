import { ref } from 'vue'
import { useApiFactory } from '@/composables/core/useApiFactory'
import { useUser } from './user'

export const useLogin = () => {
    const apiFactory = useApiFactory()
    const loading = ref(false)
    const { setToken, setUser } = useUser()
    const uiStore = useUiStore()

    const login = async (credentials: any) => {
        loading.value = true
        try {
            if (credentials.otp) {
                // Map otp to twoFactorCode and remove type for backend compatibility
                const payload = {
                    email: credentials.email,
                    password: credentials.password,
                    twoFactorCode: credentials.otp
                }
                const res = await apiFactory.auth.login(payload)
                const { accessToken, user, refreshToken } = res.data
                
                setToken(accessToken)
                setUser(user)
                if (typeof window !== 'undefined') {
                    localStorage.setItem('cf_refresh', refreshToken)
                }

                uiStore.showToast(`It's great to see you again, ${user.firstName}. You've successfully logged into your account.`, 'success', 'Welcome Back')
                navigateTo('/dashboard')
                return { success: true }
            } else {
                // Simulate credential check success for the first step
                return { success: true, requiresOtp: true }
            }
        } catch (error: any) {
            const msg = error?.response?.data?.message || "We couldn't verify your credentials. Please double-check your email and password."
            uiStore.showToast(msg, 'error', 'Login Failed')
            return { success: false, error }
        } finally {
            loading.value = false
        }
    }

    const verifyOtp = async (data: any) => {
        loading.value = true
        try {
            // Map otp to twoFactorCode and remove type for backend compatibility
            const payload = {
                email: data.email,
                password: data.password,
                twoFactorCode: data.otp
            }
            const res = await apiFactory.auth.login(payload) 
            const { accessToken, user, refreshToken } = res.data
            setToken(accessToken)
            setUser(user)
            uiStore.showToast(`Verification successful. Welcome to your dashboard, ${user.firstName}.`, 'success', 'Access Granted')
            navigateTo('/dashboard')
            return { success: true }
        } catch (error: any) {
            const msg = error?.response?.data?.message || "The verification code you entered is incorrect. Please try again or resend the code."
            uiStore.showToast(msg, 'error', 'Verification Failed')
            return { success: false }
        } finally {
            loading.value = false
        }
    }

    return { login, verifyOtp, loading }
}
