import { computed } from 'vue'

export const useUserPermissions = () => {
  const { user } = useUser()
  
  const permissions = computed(() => user.value?.permissions || [])
  const systemRole = computed(() => user.value?.role || 'EMPLOYEE')

  const hasPermission = (permission: string) => {
    if (systemRole.value === 'SUPER_ADMIN') return true
    return permissions.value.includes(permission)
  }

  const hasAnyPermission = (requiredPermissions: string[]) => {
    if (systemRole.value === 'SUPER_ADMIN') return true
    return requiredPermissions.some(p => permissions.value.includes(p))
  }

  return { permissions, systemRole, hasPermission, hasAnyPermission }
}
