<template>
  <div class="space-y-6" v-if="employee">
    <EmployeesProfileHeader :employee="employee" />

    <!-- Tabs Nav -->
    <div class="flex items-center space-x-8 border-b border-neutral-100 px-4">
      <button 
        v-for="tab in tabs" :key="tab.id"
        @click="activeTab = tab.id"
        class="pb-4 text-sm font-bold uppercase tracking-widest transition-all relative"
        :class="activeTab === tab.id ? 'text-black' : 'text-neutral-900 hover:text-neutral-600'"
      >
        {{ tab.label }}
        <div v-if="activeTab === tab.id" class="absolute bottom-0 left-0 right-0 h-0.5 bg-black"></div>
      </button>
    </div>

    <!-- Tab Content -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div class="lg:col-span-2 space-y-8">
        <div v-if="activeTab === 'info'" class="space-y-10">
          <EmployeesPersonalDetails :employee="employee" />
          <EmployeesEmploymentInfo :employee="employee" />
        </div>
        <div v-else class="card p-8 text-sm text-neutral-500 italic">
          {{ activeTab }} data is loading...
        </div>
      </div>

      <div class="space-y-6">
        <div class="card p-6">
          <h3 class="text-sm font-bold uppercase tracking-widest text-neutral-900 mb-6">Reporting To</h3>
          <div v-if="employee.manager" class="flex items-center space-x-3">
             <div class="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center text-sm font-bold">
               {{ employee.manager.firstName[0] }}{{ employee.manager.lastName[0] }}
             </div>
             <div>
               <p class="text-sm font-bold">{{ employee.manager.firstName }} {{ employee.manager.lastName }}</p>
               <p class="text-sm text-neutral-500 uppercase">{{ employee.manager.jobTitle }}</p>
             </div>
          </div>
          <p v-else class="text-sm text-neutral-900 italic">Direct reporting not established</p>
        </div>
      </div>
    </div>
  </div>
  <div v-else class="flex flex-col items-center justify-center h-64 space-y-4">
    <div class="w-12 h-12 border-4 border-neutral-100 border-t-black rounded-full animate-spin"></div>
    <p class="text-sm font-bold uppercase tracking-widest text-neutral-900">Syncing Profile...</p>
  </div>
</template>

<script setup lang="ts">
import { useGetEmployee } from '@/composables/modules/employee/useGetEmployee'

const route = useRoute()
const { fetchEmployee, employee, loading } = useGetEmployee()
const activeTab = ref('info')

const tabs = [
  { id: 'info', label: 'Overview' },
  { id: 'financial', label: 'Financials' },
  { id: 'attendance', label: 'Attendance' },
  { id: 'leave', label: 'Leave' },
  { id: 'documents', label: 'Documents' },
]

onMounted(() => {
  if (route.params.id) {
    fetchEmployee(route.params.id as string)
  }
})
</script>
