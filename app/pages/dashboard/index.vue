<template>
  <div class="space-y-10">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold text-gray-900 tracking-tight">Dashboard</h1>
        <p class="text-base text-gray-500 mt-1 font-medium">Welcome back. Here's what's happening across the organization today.</p>
      </div>
      <div class="flex items-center space-x-3 text-sm font-bold text-gray-400 tracking-tight">
        <span>{{ currentDate }}</span>
      </div>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      <div v-for="stat in dashboardStats" :key="stat.label" class="card p-8 group hover:border-primary/30 transition-all duration-500 cursor-pointer border border-gray-100 rounded-[2rem] bg-white shadow-sm hover:shadow-xl">
        <div class="flex items-center justify-between mb-6">
          <div class="p-3 bg-gray-50 rounded-xl group-hover:bg-primary group-hover:text-white transition-all duration-300">
            <component :is="stat.icon" class="w-5 h-5" />
          </div>
          <span class="text-sm font-bold text-green-600 tracking-tight">{{ stat.trend }}</span>
        </div>
        <p class="text-sm font-bold tracking-tight text-gray-400 mb-2">{{ stat.label }}</p>
        <h2 class="text-3xl font-bold text-gray-900 tracking-tight">{{ stat.value }}</h2>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-10">
      <!-- Quick Actions -->
      <div class="lg:col-span-1 space-y-8">
        <div class="card p-8 space-y-8 border border-gray-100 rounded-[2.5rem] bg-white shadow-sm">
          <h3 class="text-sm font-bold tracking-tight text-gray-900">Quick Actions</h3>
          <div class="grid grid-cols-1 gap-4">
            <button 
              v-for="action in quickActions" 
              :key="action.label"
              @click="navigateTo(action.link)"
              class="flex items-center space-x-5 p-5 bg-gray-50 hover:bg-primary group rounded-2xl transition-all duration-300"
            >
              <div class="p-2.5 bg-white group-hover:bg-white/20 rounded-xl transition-colors shadow-sm">
                <component :is="action.icon" class="w-5 h-5 text-gray-600 group-hover:text-white" />
              </div>
              <span class="text-sm font-bold tracking-tight text-gray-700 group-hover:text-white">{{ action.label }}</span>
            </button>
          </div>
        </div>

        <div class="card p-10 bg-gray-900 text-white space-y-8 rounded-[2.5rem] relative overflow-hidden shadow-2xl shadow-gray-200">
          <div class="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-40 h-40 bg-primary rounded-full blur-3xl opacity-20"></div>
          <div class="flex items-center space-x-3 relative z-10">
             <div class="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse"></div>
             <span class="text-sm font-bold tracking-tight text-gray-400">System Status</span>
          </div>
          <h4 class="text-2xl font-bold tracking-tight leading-tight relative z-10">All systems are operational and secure.</h4>
          <p class="text-sm tracking-tight text-gray-400 font-bold relative z-10">Last backup: 14 mins ago</p>
        </div>
      </div>

      <div class="lg:col-span-2 space-y-10">
        <div class="card border border-gray-100 rounded-[3rem] bg-white p-12 shadow-sm">
          <div class="flex items-center justify-between mb-10">
            <h3 class="text-sm font-bold text-gray-900 tracking-tight">System Performance</h3>
            <div class="flex items-center space-x-4">
               <div class="flex items-center space-x-2">
                 <div class="w-2.5 h-2.5 rounded-full bg-primary"></div>
                 <span class="text-sm font-bold text-gray-400">Transactions</span>
               </div>
            </div>
          </div>
          <div class="h-80 bg-gray-50/50 rounded-[2.5rem] border border-dashed border-gray-200 flex flex-col items-center justify-center space-y-4">
            <ActivityIcon class="w-12 h-12 text-gray-200" />
            <p class="text-sm font-bold text-gray-300 tracking-widest uppercase">Metric Visualization</p>
          </div>
        </div>
        
        <div class="card border border-gray-100 rounded-[3rem] bg-white p-12 shadow-sm flex flex-col">
          <h3 class="text-sm font-bold text-gray-900 tracking-tight mb-10">System Health</h3>
          <div class="flex-1 flex flex-col justify-center space-y-8">
            <div v-for="node in nodes" :key="node.name" class="flex items-center justify-between group">
              <div class="flex items-center space-x-5">
                <div class="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center border border-gray-100/50 group-hover:bg-primary/5 transition-colors">
                  <DatabaseIcon class="w-7 h-7 text-gray-900 group-hover:text-primary transition-colors" />
                </div>
                <div>
                  <p class="text-base font-bold text-gray-900 tracking-tight">{{ node.name }}</p>
                  <p class="text-sm text-gray-400 font-medium">{{ node.region }}</p>
                </div>
              </div>
              <div class="flex items-center space-x-2 px-4 py-1.5 bg-green-50 text-green-600 rounded-xl border border-green-100">
                 <span class="text-sm font-bold uppercase tracking-wider">{{ node.status }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { 
  UsersIcon, 
  CreditCardIcon, 
  CalendarIcon, 
  ActivityIcon,
  PlusIcon,
  FileTextIcon,
  ShieldIcon,
  UserIcon,
  BuildingIcon
} from 'lucide-vue-next'

import { useGetAdminStats } from '@/composables/modules/admin/useGetAdminStats'

const currentDate = new Date().toLocaleDateString('en-US', { 
  weekday: 'long', 
  year: 'numeric', 
  month: 'long', 
  day: 'numeric' 
})

const { stats, getStats } = useGetAdminStats()

const dashboardStats = computed(() => [
  { label: 'Total Staff', value: stats.value?.totalUsers || 0, icon: UsersIcon, trend: '+12.5%' },
  { label: 'Subsidiaries', value: stats.value?.totalSubsidiaries || 0, icon: BuildingIcon, trend: '+0%' },
  { label: 'Active Payroll', value: '₦' + (stats.value?.totalPayroll || '0'), icon: CreditCardIcon, trend: '+2.1%' },
  { label: 'Audit Logs', value: stats.value?.auditCount || 0, icon: ActivityIcon, trend: '+142' },
])

const nodes = ref([
  { name: 'Primary DB Node', region: 'us-east-1', status: 'Healthy' },
  { name: 'Redis Cache', region: 'us-east-1', status: 'Online' },
])

const { hasPermission } = useUserPermissions()

const allQuickActions = [
  { label: 'Add Employee', icon: PlusIcon, link: '/employees', permission: 'manage_employees' },
  { label: 'Process Payroll', icon: CreditCardIcon, link: '/payroll', permission: 'process_payroll' },
  { label: 'Data Management', icon: BuildingIcon, link: '/dashboard/data-management', permission: 'manage_system' },
  { label: 'View Reports', icon: FileTextIcon, link: '/dashboard/audit', permission: 'view_audit_logs' },
]

const quickActions = computed(() => {
  return allQuickActions.filter(action => !action.permission || hasPermission(action.permission))
})

onMounted(() => {
  getStats()
})
</script>
