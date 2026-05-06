import { ref } from 'vue'
import { useApiFactory } from "@/composables/core/useApiFactory"
import { useCustomToast } from "@/composables/core/useCustomToast"

export const useRoles = () => {
    const apiFactory = useApiFactory()
    const loading = ref(false)
    const roles = ref<any[]>([])
    const { showToast } = useCustomToast()

    const fetchRoles = async () => {
        loading.value = true
        try {
            const res = await apiFactory.admin.getRoles()
            roles.value = res.data?.items || res.data || []
        } catch (error: any) {
            showToast({
                title: 'Error',
                message: error?.response?.data?.message || 'Failed to fetch roles',
                toastType: 'error'
            })
        } finally {
            loading.value = false
        }
    }

    const createRole = async (data: any) => {
        loading.value = true
        try {
            await apiFactory.admin.createRole(data)
            showToast({ title: 'Success', message: 'Role created successfully', toastType: 'success' })
            await fetchRoles()
        } catch (error: any) {
            showToast({
                title: 'Error',
                message: error?.response?.data?.message || 'Failed to create role',
                toastType: 'error'
            })
        } finally {
            loading.value = false
        }
    }

    const assignPermissions = async (roleId: string, permissionIds: string[]) => {
        loading.value = true
        try {
            await apiFactory.admin.assignPermissions(roleId, { permissionIds })
            showToast({ title: 'Success', message: 'Permissions updated', toastType: 'success' })
            await fetchRoles()
        } catch (error: any) {
            showToast({
                title: 'Error',
                message: error?.response?.data?.message || 'Failed to update permissions',
                toastType: 'error'
            })
        } finally {
            loading.value = false
        }
    }

    return { loading, roles, fetchRoles, createRole, assignPermissions }
}

export const usePermissions = () => {
    const apiFactory = useApiFactory()
    const loading = ref(false)
    const permissions = ref<any[]>([])
    const { showToast } = useCustomToast()

    const fetchPermissions = async () => {
        loading.value = true
        try {
            const res = await apiFactory.admin.getPermissions()
            permissions.value = res.data?.items || res.data || []
        } catch (error: any) {
            showToast({
                title: 'Error',
                message: error?.response?.data?.message || 'Failed to fetch permissions',
                toastType: 'error'
            })
        } finally {
            loading.value = false
        }
    }

    return { loading, permissions, fetchPermissions }
}
