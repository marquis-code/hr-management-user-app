<template>
  <div class="space-y-12 font-sans pb-20">
    <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
      <div>
        <h1 class="text-3xl font-bold text-gray-900 tracking-tight">System Control Center</h1>
        <p class="text-base text-gray-500 mt-1 font-medium">Cross-subsidiary governance and system-wide security monitoring.</p>
      </div>
      <div class="flex items-center space-x-4">
        <div class="flex items-center space-x-3 px-5 py-2.5 bg-green-50 text-green-700 rounded-2xl border border-green-100 shadow-sm shadow-green-600/5">
          <div class="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></div>
          <span class="text-sm font-bold tracking-tight">Cloud Node Healthy</span>
        </div>
        <div class="h-10 w-px bg-gray-100 hidden lg:block"></div>
        <button class="p-3 bg-white border border-gray-100 rounded-2xl text-gray-400 hover:text-primary transition-all shadow-sm">
            <RefreshCwIcon class="w-5 h-5" />
        </button>
      </div>
    </div>

    <!-- Executive Stats -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      <div v-for="stat in adminStats" :key="stat.label" class="card p-8 border border-gray-100 rounded-[2.5rem] bg-white hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all duration-500 group relative overflow-hidden">
        <div class="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-bl-[3rem] -mr-6 -mt-6 group-hover:bg-primary/10 transition-colors"></div>
        <p class="text-sm font-bold text-gray-400 tracking-tight mb-4">{{ stat.label }}</p>
        <h2 class="text-4xl font-bold text-gray-900 tracking-tight leading-none">{{ stat.value }}</h2>
        <div class="mt-8 flex items-center text-sm font-bold text-gray-500 group-hover:text-primary transition-colors">
            <ActivityIcon class="w-4 h-4 mr-2 opacity-50" />
            <span>{{ stat.subtext }}</span>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-10">
      <!-- Real-time Audit Stream -->
      <div class="card flex flex-col h-[700px] border border-gray-100 rounded-[3rem] bg-white overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-500">
        <div class="p-10 border-b border-gray-50 flex items-center justify-between bg-gray-50/10">
            <div>
                <h3 class="text-lg font-bold text-gray-900 tracking-tight">Live Audit Stream</h3>
                <p class="text-sm text-gray-400 font-medium mt-0.5">Real-time recording of administrative actions</p>
            </div>
            <button class="px-6 py-2.5 bg-white border border-gray-100 text-sm font-bold text-gray-600 rounded-xl hover:bg-gray-50 transition-all">View History</button>
        </div>
        <div class="flex-1 overflow-y-auto p-10 space-y-10 custom-scrollbar">
            <div v-for="log in auditLogs" :key="log.id" class="flex items-start space-x-6 group">
                <div class="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center flex-shrink-0 text-gray-400 group-hover:bg-primary group-hover:text-white group-hover:shadow-lg group-hover:shadow-primary/20 transition-all duration-500 border border-gray-100/50">
                    <ShieldCheckIcon v-if="log.action === 'LOGIN'" class="w-6 h-6" />
                    <DatabaseIcon v-else-if="log.action === 'UPDATE'" class="w-6 h-6" />
                    <UserPlusIcon v-else-if="log.action === 'CREATE'" class="w-6 h-6" />
                    <TrashIcon v-else class="w-6 h-6" />
                </div>
                <div class="space-y-2 pt-1 flex-1">
                    <div class="flex items-center justify-between">
                        <p class="text-sm text-gray-900 font-medium leading-relaxed">
                            <span class="font-bold text-gray-900 hover:text-primary cursor-pointer transition-all">{{ log.user }}</span>
                            <span class="text-gray-400 mx-1">initiated a</span>
                            <span class="font-bold text-gray-900 uppercase tracking-wider text-[11px] bg-gray-100 px-2 py-0.5 rounded-md">{{ log.action }}</span>
                            <span class="text-gray-400 mx-1">on</span>
                            <span class="font-bold text-gray-900">{{ log.resource }}</span>
                        </p>
                    </div>
                    <div class="flex items-center space-x-6 text-sm font-bold text-gray-400 tracking-tight">
                        <span class="flex items-center space-x-2">
                          <ClockIcon class="w-4 h-4 opacity-40" />
                          <span>{{ log.time }}</span>
                        </span>
                        <span class="opacity-20">•</span>
                        <span class="flex items-center space-x-2">
                             <GlobeIcon class="w-4 h-4 opacity-40" />
                             <span>IP: {{ log.ip }}</span>
                        </span>
                    </div>
                </div>
            </div>
        </div>
      </div>

      <!-- User Governance Table -->
      <div class="card flex flex-col h-[700px] border border-gray-100 rounded-[3rem] bg-white overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-500">
        <div class="p-10 border-b border-gray-50 flex items-center justify-between bg-gray-50/10">
            <div>
                <h3 class="text-lg font-bold text-gray-900 tracking-tight">Account Governance</h3>
                <p class="text-sm text-gray-400 font-medium mt-0.5">Management of administrative access tiers</p>
            </div>
            <button @click="navigateTo('/dashboard/settings/roles')" class="px-8 py-3.5 bg-gray-900 text-white text-sm font-bold rounded-2xl hover:bg-black transition-all active:scale-95 shadow-xl shadow-black/10">Manage Access</button>
        </div>
        <div class="flex-1 overflow-y-auto custom-scrollbar">
            <table class="w-full text-left">
                <thead class="bg-gray-50/50 sticky top-0 border-b border-gray-100 backdrop-blur-md z-10">
                    <tr>
                        <th class="px-10 py-6 text-sm font-bold text-gray-400 tracking-tight">Identity & Access</th>
                        <th class="px-10 py-6 text-sm font-bold text-gray-400 tracking-tight">Security tier</th>
                        <th class="px-10 py-6 text-sm font-bold text-gray-400 tracking-tight text-right">Governance</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-gray-50">
                    <tr v-for="user in users" :key="user.id" class="hover:bg-gray-50/30 transition-all group">
                        <td class="px-10 py-8">
                            <div class="flex items-center space-x-4">
                                <div class="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center font-black text-gray-400 group-hover:bg-primary group-hover:text-white transition-all">
                                    {{ user.email?.[0]?.toUpperCase() }}
                                </div>
                                <div>
                                    <p class="text-sm font-bold text-gray-900 tracking-tight leading-none">{{ user.email }}</p>
                                    <p class="text-sm text-gray-400 font-medium tracking-tight mt-1.5">Last sync: {{ user.lastLoginAt ? new Date(user.lastLoginAt).toLocaleTimeString() : 'Never' }}</p>
                                </div>
                            </div>
                        </td>
                        <td class="px-10 py-8">
                            <span class="px-4 py-1.5 border border-gray-100 bg-gray-50 rounded-xl text-sm font-bold text-gray-600 tracking-tight shadow-sm">{{ user.role?.replace('_', ' ').toLowerCase() }}</span>
                        </td>
                        <td class="px-10 py-8 text-right">
                             <div @click="handleToggle(user)" class="flex items-center justify-end space-x-3 cursor-pointer group/toggle">
                                <div class="w-2.5 h-2.5 rounded-full shadow-sm" :class="user.isActive ? 'bg-green-500 shadow-green-500/20' : 'bg-red-500 shadow-red-500/20'"></div>
                                <span class="text-sm font-bold text-gray-400 group-hover/toggle:text-gray-900 transition-colors">{{ user.isActive ? 'Authorized' : 'Deauthorized' }}</span>
                             </div>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { 
    RefreshCwIcon, 
    ActivityIcon, 
    ShieldCheckIcon, 
    DatabaseIcon, 
    UserPlusIcon, 
    TrashIcon, 
    ClockIcon, 
    GlobeIcon 
} from 'lucide-vue-next'
import { useGetAdminStats } from '@/composables/modules/admin/useGetAdminStats'
import { useGetAuditLogs } from '@/composables/modules/admin/useGetAuditLogs'
import { useToggleUserStatus } from '@/composables/modules/admin/useToggleUserStatus'
import { useGetUsers } from '@/composables/modules/admin/useGetUsers'

const { stats, loading: statsLoading, getStats } = useGetAdminStats()
const { logs, loading: logsLoading, getLogs } = useGetAuditLogs()
const { toggleStatus } = useToggleUserStatus()
const { users, fetchUsers } = useGetUsers()

onMounted(() => {
    getStats()
    getLogs()
    fetchUsers()
})

const adminStats = computed(() => [
    { label: 'Cloud Users', value: stats.value?.totalUsers || 0, subtext: 'System-wide identities' },
    { label: 'Operational Nodes', value: stats.value?.totalSubsidiaries || 0, subtext: 'Subsidiary business units' },
    { label: 'Security Events', value: stats.value?.auditCount || 0, subtext: 'Immutable audit logs' },
    { label: 'Infrastructure', value: '99.9%', subtext: 'High availability status' },
])

const auditLogs = computed(() => logs.value || [])

const handleToggle = async (user) => {
    await toggleStatus(user.id)
    await fetchUsers()
    await getStats()
}
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #f1f1f1;
  border-radius: 10px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: #e5e5e5;
}
</style>
