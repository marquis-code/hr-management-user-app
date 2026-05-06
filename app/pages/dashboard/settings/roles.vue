<template>
  <div class="space-y-12 font-sans pb-20">
    <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
      <div>
        <h1 class="text-3xl font-bold text-gray-900 tracking-tight">Roles & Permissions</h1>
        <p class="text-base text-gray-500 mt-1 font-medium">Define security tiers and granular system-wide access controls.</p>
      </div>
      <UiBaseButton @click="showRoleModal = true" size="lg" class="shadow-lg shadow-primary/10">
        <PlusIcon class="w-5 h-5 mr-2" />
        <span>Create Identity Tier</span>
      </UiBaseButton>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-12">
      <!-- Roles List -->
      <div class="lg:col-span-1 space-y-6">
        <h3 class="text-sm font-bold text-gray-400 tracking-tight px-2 uppercase tracking-[0.2em]">Defined security tiers</h3>
        <div class="space-y-4">
            <div 
              v-for="role in roles" 
              :key="role.id"
              @click="selectedRole = role"
              class="p-8 cursor-pointer border border-gray-100 rounded-[2.5rem] transition-all duration-500 group relative overflow-hidden"
              :class="selectedRole?.id === role.id ? 'bg-gray-900 text-white border-gray-900 shadow-2xl shadow-gray-200' : 'bg-white hover:border-primary/30 hover:shadow-xl'"
            >
              <div v-if="selectedRole?.id === role.id" class="absolute top-0 right-0 p-6 opacity-10">
                  <ShieldCheckIcon class="w-12 h-12" />
              </div>
              <div class="flex items-center justify-between relative z-10">
                <h3 class="text-base font-bold tracking-tight">{{ role.name }}</h3>
                <ChevronRightIcon 
                    class="w-5 h-5 transition-all duration-300" 
                    :class="selectedRole?.id === role.id ? 'translate-x-1 opacity-100' : 'opacity-20 group-hover:opacity-100 group-hover:translate-x-1'" 
                />
              </div>
              <p 
                class="text-sm mt-3 font-medium transition-colors" 
                :class="selectedRole?.id === role.id ? 'text-gray-400' : 'text-gray-500'"
              >
                {{ role.permissions?.length || 0 }} operational permissions
              </p>
            </div>
        </div>
      </div>

      <!-- Permissions Editor -->
      <div class="lg:col-span-2">
        <Transition name="fade" mode="out-in">
            <div v-if="selectedRole" :key="selectedRole.id" class="card p-12 border border-gray-100 rounded-[3.5rem] bg-white space-y-12 shadow-sm relative overflow-hidden">
              <div class="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none"></div>
              
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative z-10">
                <div>
                  <h2 class="text-2xl font-bold text-gray-900 tracking-tight">{{ selectedRole.name }}</h2>
                  <p class="text-base text-gray-500 font-medium mt-1">{{ selectedRole.description || 'Global administrative access tier' }}</p>
                </div>
                <UiBaseButton 
                  @click="savePermissions" 
                  :disabled="loading"
                  size="lg"
                  class="h-14 px-10"
                >
                  <Loader2Icon v-if="loading" class="w-5 h-5 animate-spin mr-2" />
                  <span>{{ loading ? 'Updating...' : 'Commit Changes' }}</span>
                </UiBaseButton>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                <div 
                  v-for="permission in permissions" 
                  :key="permission.id"
                  @click="togglePermission(permission.id)"
                  class="flex items-center justify-between p-7 rounded-[2rem] border border-gray-100 hover:border-primary/40 cursor-pointer transition-all duration-300 group relative overflow-hidden"
                  :class="{ 'bg-primary-light/5 border-primary/20 shadow-lg shadow-primary/5': hasPermission(permission.id) }"
                >
                  <div class="space-y-2">
                    <p class="text-sm font-bold transition-colors" :class="hasPermission(permission.id) ? 'text-primary' : 'text-gray-900'">{{ formatPermissionName(permission.name) }}</p>
                    <p class="text-xs font-bold uppercase tracking-widest text-gray-400 opacity-60 group-hover:opacity-100 transition-opacity">{{ permission.name }}</p>
                  </div>
                  <div 
                    class="w-7 h-7 rounded-xl border-2 flex items-center justify-center transition-all duration-500"
                    :class="hasPermission(permission.id) ? 'bg-primary border-primary rotate-0' : 'border-gray-100 group-hover:border-primary/30 rotate-12 group-hover:rotate-0'"
                  >
                    <CheckIcon v-if="hasPermission(permission.id)" class="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>
            </div>

            <div v-else key="empty" class="h-full min-h-[500px] flex flex-col items-center justify-center py-20 space-y-8 bg-gray-50/30 rounded-[3.5rem] border border-dashed border-gray-200">
              <div class="w-24 h-24 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm flex items-center justify-center relative">
                <div class="absolute inset-0 bg-primary/5 rounded-[2.5rem] animate-ping opacity-20"></div>
                <ShieldCheckIcon class="w-12 h-12 text-gray-300" />
              </div>
              <div class="text-center space-y-2">
                <p class="text-lg font-bold text-gray-900 tracking-tight">Identity tier not selected</p>
                <p class="text-sm text-gray-400 font-medium max-w-xs leading-relaxed">Choose a security tier from the left panel to modify its operational permissions.</p>
              </div>
            </div>
        </Transition>
      </div>
    </div>

    <!-- Create Role Modal -->
    <Transition name="fade">
        <div v-if="showRoleModal" class="fixed inset-0 bg-gray-900/60 backdrop-blur-xl z-[200] flex items-center justify-center p-6">
          <div class="bg-white border border-gray-100 rounded-[3rem] max-w-lg w-full p-12 space-y-12 shadow-2xl relative overflow-hidden">
            <div class="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                <PlusCircleIcon class="w-24 h-24 text-primary" />
            </div>
            
            <div class="relative z-10">
              <h3 class="text-3xl font-bold text-gray-900 tracking-tight">Define Identity Tier</h3>
              <p class="text-base text-gray-500 font-medium mt-1">Establish a new system-wide security level.</p>
            </div>

            <div class="space-y-8 relative z-10">
              <div class="space-y-3">
                <label class="text-sm font-bold text-gray-700 px-1">Security Tier Name</label>
                <input v-model="newRole.name" type="text" class="block w-full bg-gray-50/50 border border-transparent focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 rounded-2xl py-4.5 px-6 text-sm font-bold text-gray-900 transition-all outline-none" placeholder="e.g. Regional Compliance Officer" />
              </div>
              <div class="space-y-3">
                <label class="text-sm font-bold text-gray-700 px-1">Functional Scope</label>
                <textarea v-model="newRole.description" class="block w-full bg-gray-50/50 border border-transparent focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 rounded-2xl py-4.5 px-6 text-sm font-bold text-gray-900 transition-all outline-none h-32 resize-none" placeholder="Briefly describe the operational mandate for this tier..."></textarea>
              </div>
            </div>

            <div class="flex items-center space-x-6 pt-4 relative z-10">
              <button @click="showRoleModal = false" class="flex-1 px-8 py-5 bg-gray-50 text-sm font-bold text-gray-500 rounded-2xl hover:bg-gray-100 transition-all">Discard</button>
              <button @click="handleCreateRole" class="flex-1 px-8 py-5 bg-primary text-white text-sm font-bold rounded-2xl hover:bg-primary-dark transition-all shadow-xl shadow-primary/20">Establish Tier</button>
            </div>
          </div>
        </div>
    </Transition>
  </div>
</template>

<script setup>
import { 
    PlusIcon, 
    ChevronRightIcon, 
    CheckIcon, 
    ShieldCheckIcon, 
    Loader2Icon, 
    ShieldIcon,
    PlusCircleIcon
} from 'lucide-vue-next'
import { useRoles, usePermissions } from '@/composables/modules/admin/useRolesManagement'

const { roles, loading, fetchRoles, createRole, assignPermissions } = useRoles()
const { permissions, fetchPermissions } = usePermissions()
const uiStore = useUiStore()

const selectedRole = ref(null)
const showRoleModal = ref(false)
const newRole = ref({ name: '', description: '' })
const activePermissions = ref([])

onMounted(async () => {
  await fetchRoles()
  await fetchPermissions()
  if (roles.value?.length > 0) {
    selectedRole.value = roles.value[0]
  }
})

watch(selectedRole, (role) => {
  if (role) {
    activePermissions.value = role.permissions?.map(p => p.id) || []
  }
})

const hasPermission = (id) => activePermissions.value.includes(id)

const togglePermission = (id) => {
  const index = activePermissions.value.indexOf(id)
  if (index > -1) {
    activePermissions.value.splice(index, 1)
  } else {
    activePermissions.value.push(id)
  }
}

const formatPermissionName = (name) => {
  return name.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
}

const handleCreateRole = async () => {
  if (!newRole.value.name) return
  try {
      await createRole(newRole.value)
      uiStore.showToast("Success! The '" + newRole.value.name + "' security tier has been established.", 'success', 'Tier Created')
      showRoleModal.value = false
      newRole.value = { name: '', description: '' }
      await fetchRoles()
  } catch (err) {
      uiStore.showToast("Could not establish security tier. Please verify name uniqueness.", 'error', 'Error')
  }
}

const savePermissions = async () => {
  if (!selectedRole.value) return
  try {
      await assignPermissions(selectedRole.value.id, activePermissions.value)
      uiStore.showToast("Operational permissions for '" + selectedRole.value.name + "' have been updated.", 'success', 'Changes Committed')
      await fetchRoles()
  } catch (err) {
      uiStore.showToast("Failed to commit permission changes. System encountered a sync error.", 'error', 'Error')
  }
}
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: all 0.4s ease;
}
.fade-enter-from {
  opacity: 0;
  transform: translateY(15px);
}
.fade-leave-to {
  opacity: 0;
  transform: translateY(-15px);
}
</style>
