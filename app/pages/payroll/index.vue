<template>
  <div class="space-y-10">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold text-gray-900 tracking-tight">Payroll</h1>
        <p class="text-base text-gray-500 mt-1 font-medium">Manage cycles, salaries, and tax compliance across all subsidiaries.</p>
      </div>
      <button 
        @click="navigateTo('/payroll/new')"
        class="px-8 py-3.5 bg-primary text-white text-base font-bold rounded-2xl hover:bg-primary-dark hover:-translate-y-0.5 transition-all active:scale-95 shadow-lg shadow-primary/10 flex items-center space-x-2"
      >
        <PlusIcon class="w-5 h-5" />
        <span>New Period</span>
      </button>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div class="relative group">
          <div class="absolute -inset-0.5 bg-gradient-to-r from-primary to-primary-light rounded-[2.5rem] blur opacity-5 group-hover:opacity-10 transition duration-1000"></div>
          <div class="relative card p-8 bg-white border border-gray-100 rounded-[2rem] overflow-hidden">
            <p class="text-sm font-bold text-gray-400 tracking-tight">Current Period</p>
            <h2 class="text-3xl font-bold mt-2 text-gray-900">April 2024</h2>
            <div class="mt-10 flex items-center justify-between">
              <span class="px-3 py-1 bg-amber-50 text-amber-600 text-sm font-bold rounded-lg border border-amber-100">Draft</span>
              <button class="text-sm font-bold text-primary hover:underline">View Entries</button>
            </div>
          </div>
      </div>

      <div class="card p-8 bg-white border border-gray-100 rounded-[2rem]">
        <p class="text-sm font-bold text-gray-400 tracking-tight">Total Disbursement</p>
        <h2 class="text-3xl font-bold mt-2 text-gray-900">₦42.8M</h2>
        <div class="mt-10 flex items-center space-x-2">
            <span class="text-sm font-bold text-green-600">+1.2%</span>
            <span class="text-sm font-medium text-gray-400">from last month</span>
        </div>
      </div>

      <div class="card p-8 bg-white border border-gray-100 rounded-[2rem]">
        <p class="text-sm font-bold text-gray-400 tracking-tight">Tax & Statutory</p>
        <h2 class="text-3xl font-bold mt-2 text-gray-900">₦8.4M</h2>
        <p class="text-sm font-medium text-gray-400 mt-10">PAYE, Pension, NHF</p>
      </div>
    </div>

    <!-- Recent Periods -->
    <div class="space-y-6">
      <div class="flex items-center justify-between">
          <h3 class="text-lg font-bold text-gray-900 tracking-tight">Payroll History</h3>
          <div class="flex items-center space-x-4">
              <button class="text-sm font-bold text-gray-400 hover:text-primary transition-colors">Export History</button>
          </div>
      </div>

      <div class="card border border-gray-100 rounded-[2.5rem] bg-white overflow-hidden shadow-sm">
        <div v-if="loading" class="p-20 flex flex-col items-center justify-center space-y-4">
            <Loader2Icon class="w-10 h-10 animate-spin text-primary opacity-20" />
            <p class="text-sm font-bold text-gray-400">Loading payroll data...</p>
        </div>

        <div v-else-if="!periods.length" class="p-32 flex flex-col items-center justify-center text-center space-y-6">
            <div class="w-20 h-20 bg-gray-50 rounded-[2rem] flex items-center justify-center">
                <CreditCardIcon class="w-10 h-10 text-gray-300" />
            </div>
            <div class="space-y-2 max-w-xs">
                <h4 class="text-lg font-bold text-gray-900">No payroll history found</h4>
                <p class="text-sm text-gray-400 font-medium">You haven't initiated any payroll periods yet. Start by creating your first one.</p>
            </div>
            <button 
                @click="navigateTo('/payroll/new')"
                class="px-8 py-3 bg-gray-900 text-white text-sm font-bold rounded-2xl hover:bg-black transition-all"
            >
                Create First Period
            </button>
        </div>

        <div v-else class="overflow-x-auto">
            <table class="w-full">
              <thead class="bg-gray-50/50 border-b border-gray-100">
                <tr>
                  <th class="px-8 py-5 text-sm font-bold text-gray-500 text-left">Period</th>
                  <th class="px-8 py-5 text-sm font-bold text-gray-500 text-left">Processed At</th>
                  <th class="px-8 py-5 text-sm font-bold text-gray-500 text-left">Total Net</th>
                  <th class="px-8 py-5 text-sm font-bold text-gray-500 text-left">Status</th>
                  <th class="px-8 py-5 text-sm font-bold text-gray-500 text-right">Action</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-50">
                <tr v-for="p in periods" :key="p.id" class="hover:bg-gray-50/50 transition-colors group">
                  <td class="px-8 py-6 font-bold text-sm text-gray-900">{{ p.month }} {{ p.year }}</td>
                  <td class="px-8 py-6 text-sm font-medium text-gray-500">{{ p.processedAt || 'Pending' }}</td>
                  <td class="px-8 py-6 text-sm font-bold text-gray-900">{{ p.totalNet || '₦0.00' }}</td>
                  <td class="px-8 py-6">
                    <span 
                        :class="[
                            'px-3 py-1 rounded-full text-sm font-bold border',
                            p.status === 'PROCESSED' ? 'bg-green-50 text-green-700 border-green-100' : 'bg-amber-50 text-amber-700 border-amber-100'
                        ]"
                    >
                       {{ p.status?.toLowerCase() }}
                    </span>
                  </td>
                  <td class="px-8 py-6 text-right">
                    <button class="p-2 text-gray-400 hover:text-primary transition-all opacity-0 group-hover:opacity-100">
                        <DownloadIcon class="w-5 h-5" />
                    </button>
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
import { PlusIcon, DownloadIcon, Loader2Icon, CreditCardIcon } from 'lucide-vue-next'
import { useGetPayrollPeriods } from '@/composables/modules/payroll/useGetPayrollPeriods'

const { periods, fetchPeriods, loading } = useGetPayrollPeriods()

onMounted(() => {
  fetchPeriods()
})
</script>
