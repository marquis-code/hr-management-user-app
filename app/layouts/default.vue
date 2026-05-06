<template>
  <div class="min-h-screen bg-white flex relative overflow-x-hidden font-sans">
    <!-- Mobile Sidebar Overlay -->
    <div 
      v-if="isSidebarOpen" 
      @click="isSidebarOpen = false"
      class="fixed inset-0 bg-gray-900/20 backdrop-blur-md z-[100] lg:hidden transition-opacity duration-500"
    ></div>

    <!-- Sidebar -->
    <aside 
      class="w-72 bg-white border-r border-gray-100 flex flex-col fixed h-full transition-all duration-500 z-[110] lg:z-20"
      :class="isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'"
    >
      <div class="p-8 border-b border-gray-50 flex items-center justify-between">
        <NuxtLink to="/" class="flex items-center space-x-3 group">
            <div class="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <ShieldCheckIcon class="w-6 h-6 text-white" />
            </div>
            <div>
                <h1 class="text-base font-bold tracking-tight text-gray-900">Capital Field</h1>
                <p class="text-sm text-primary font-bold tracking-tight">HR Management</p>
            </div>
        </NuxtLink>
        <button @click="isSidebarOpen = false" class="lg:hidden p-2 text-gray-400 hover:text-primary">
            <XIcon class="w-6 h-6" />
        </button>
      </div>

      <nav class="flex-1 overflow-y-auto py-8 px-4 space-y-1.5">
        <NuxtLink 
          v-for="item in menuItems" 
          :key="item.path"
          :to="item.path"
          @click="isSidebarOpen = false"
          class="flex items-center space-x-3 px-5 py-4 rounded-2xl transition-all duration-300 group hover:bg-primary-light/5 hover:text-primary"
          active-class="bg-primary !text-white shadow-none"
        >
          <component :is="item.icon" class="w-5 h-5 opacity-60 group-hover:opacity-100 transition-opacity" />
          <span class="text-sm font-semibold tracking-tight">{{ item.name }}</span>
        </NuxtLink>
      </nav>

      <div class="p-6 border-t border-gray-50 bg-gray-50/30">
        <div class="flex items-center space-x-4">
          <div class="w-11 h-11 rounded-2xl bg-primary flex items-center justify-center text-white text-sm font-bold border-2 border-white">
            {{ user?.firstName?.[0] }}{{ user?.lastName?.[0] || 'U' }}
          </div>
          <div class="flex-1 overflow-hidden">
            <p class="text-base font-bold text-gray-900 tracking-tight truncate">{{ user?.firstName }} {{ user?.lastName }}</p>
            <p class="text-sm font-semibold text-gray-400 tracking-tight truncate capitalize">{{ user?.role?.replace('_', ' ').toLowerCase() }}</p>
          </div>
          <button @click="showLogoutModal = true" class="text-gray-300 hover:text-primary transition-colors p-1.5 hover:bg-primary-light/10 rounded-xl">
            <LogOutIcon class="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 flex flex-col min-h-screen bg-white transition-all duration-500" :class="'lg:ml-72'">
      <!-- Topbar -->
      <header class="h-20 bg-white/80 backdrop-blur-md border-b border-gray-50 flex items-center justify-between px-6 lg:px-10 sticky top-0 z-10 shadow-none">
        <div class="flex items-center space-x-4">
            <button @click="isSidebarOpen = true" class="lg:hidden p-2 text-gray-900 hover:bg-gray-50 rounded-xl transition-all">
                <MenuIcon class="w-6 h-6" />
            </button>
            <div class="hidden lg:block w-1.5 h-1.5 rounded-full bg-primary"></div>
            <h2 class="text-base font-bold text-gray-900 tracking-tight truncate max-w-[150px] lg:max-w-none">{{ currentPageTitle }}</h2>
        </div>
        
        <div class="flex items-center space-x-4 lg:space-x-8">
          <button @click="showNotificationSidebar = true" class="relative p-2.5 text-gray-400 hover:text-primary transition-all group hover:bg-gray-50 rounded-xl">
            <BellIcon class="w-5 h-5 group-hover:scale-110" />
            <span class="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full ring-2 ring-white"></span>
          </button>
          <div class="hidden lg:block h-8 w-px bg-gray-100"></div>
          <p class="hidden lg:block text-sm font-bold text-gray-400 tracking-tight">{{ today }}</p>
        </div>
      </header>

      <!-- Page Content -->
      <div class="p-4 lg:p-10 max-w-7xl w-full mx-auto">
        <slot />
      </div>
    </main>

    <!-- Logout Confirmation -->
    <UiConfirmationModal
      :is-open="showLogoutModal"
      title="End session?"
      message="You will be required to sign in again to access the HR platform. Are you sure you want to log out?"
      confirm-text="Sign out"
      :icon="LogOutIcon"
      @confirm="handleLogout"
    />

    <NotificationsNotificationSidebar 
      :is-open="showNotificationSidebar" 
      @close="showNotificationSidebar = false" 
    />
  </div>
</template>

<script setup>
import { 
  LayoutDashboardIcon, 
  UsersIcon, 
  BriefcaseIcon, 
  CalendarCheckIcon, 
  CreditCardIcon, 
  LineChartIcon, 
  FileTextIcon,
  SettingsIcon,
  LogOutIcon,
  BellIcon,
  ShieldCheckIcon,
  MenuIcon,
  XIcon,
  BuildingIcon
} from 'lucide-vue-next'
import { useUser } from '@/composables/modules/auth/user'
import { useUserPermissions } from '@/composables/core/useUserPermissions'

const route = useRoute()
const { user, logOut } = useUser()
const isSidebarOpen = ref(false)
const showLogoutModal = ref(false)
const showNotificationSidebar = ref(false)

const { hasPermission } = useUserPermissions()

const allMenuItems = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboardIcon, permission: 'view_dashboard' },
  { name: 'Employees', path: '/employees', icon: UsersIcon, permission: 'manage_employees' },
  { name: 'Recruitment', path: '/recruitment', icon: BriefcaseIcon, permission: 'manage_recruitment' },
  { name: 'Leave', path: '/leave', icon: CalendarCheckIcon, permission: 'view_leave' },
  { name: 'Payroll', path: '/payroll', icon: CreditCardIcon, permission: 'process_payroll' },
  { name: 'Data setup', path: '/dashboard/data-management', icon: BuildingIcon, permission: 'manage_system' },
  { name: 'Authorization', path: '/dashboard/approvals', icon: ShieldCheckIcon, permission: 'manage_approvals' },
  { name: 'Audit logs', path: '/dashboard/audit', icon: FileTextIcon, permission: 'view_audit_logs' },
  { name: 'Roles & Access', path: '/dashboard/settings/roles', icon: ShieldCheckIcon, permission: 'manage_roles' },
  { name: 'Induction', path: '/admin/induction', icon: BriefcaseIcon, permission: 'manage_onboarding' },
  { name: 'My Induction', path: '/induction', icon: ShieldCheckIcon },
  { name: 'Settings', path: '/dashboard/settings', icon: SettingsIcon },
]

const menuItems = computed(() => {
  return allMenuItems.filter(item => !item.permission || hasPermission(item.permission))
})

const handleLogout = () => {
  showLogoutModal.value = false
  logOut()
}

const currentPageTitle = computed(() => {
  const item = allMenuItems.find(i => i.path === route.path)
  return item ? item.name : 'System overview'
})

const today = computed(() => {
  return new Date().toLocaleDateString('en-US', { 
    weekday: 'short', 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  })
})
</script>

