<template>
  <div class="space-y-8">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold">Loans & Advances</h1>
        <p class="text-sm text-neutral-500 mt-1">Manage staff credit facilities and repayment schedules</p>
      </div>
      <button @click="showRequestModal = true" class="btn-primary flex items-center space-x-2">
        <DollarSignIcon class="w-4 h-4" />
        <span>Request Advance</span>
      </button>
    </div>

    <!-- Loan Stats -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="card p-6">
        <p class="text-sm uppercase font-bold tracking-widest text-neutral-900">Active Loans</p>
        <h2 class="text-3xl font-bold mt-2">₦12.4M</h2>
        <p class="text-sm text-neutral-500 mt-4">42 staff participating</p>
      </div>
      <div class="card p-6 border-amber-100 bg-amber-50/20">
        <p class="text-sm uppercase font-bold tracking-widest text-amber-600">Pending Approval</p>
        <h2 class="text-3xl font-bold mt-2 text-amber-700">₦2.1M</h2>
        <p class="text-sm text-amber-500 mt-4">8 requests awaiting review</p>
      </div>
      <div class="card p-6 border-green-100 bg-green-50/20">
        <p class="text-sm uppercase font-bold tracking-widest text-green-600">Monthly Recoveries</p>
        <h2 class="text-3xl font-bold mt-2 text-green-700">₦1.8M</h2>
        <p class="text-sm text-green-500 mt-4">Automated payroll deductions</p>
      </div>
    </div>

    <!-- Loan Table -->
    <div class="card">
        <div class="p-6 border-b border-neutral-100 flex items-center justify-between">
            <h3 class="text-sm font-bold uppercase tracking-widest text-neutral-900">All Loan Records</h3>
            <div class="flex items-center space-x-2">
                <button class="px-3 py-1 bg-black text-white text-sm font-bold rounded-full">ALL</button>
                <button class="px-3 py-1 hover:bg-neutral-100 text-sm font-bold rounded-full text-neutral-500">PENDING</button>
                <button class="px-3 py-1 hover:bg-neutral-100 text-sm font-bold rounded-full text-neutral-500">PAID</button>
            </div>
        </div>
        <div class="overflow-x-auto">
            <table class="w-full text-left">
                <thead class="bg-neutral-50 border-b border-neutral-100">
                    <tr>
                        <th class="px-6 py-4 text-sm font-bold uppercase tracking-widest text-neutral-500">Employee</th>
                        <th class="px-6 py-4 text-sm font-bold uppercase tracking-widest text-neutral-500">Principal</th>
                        <th class="px-6 py-4 text-sm font-bold uppercase tracking-widest text-neutral-500">Repayment</th>
                        <th class="px-6 py-4 text-sm font-bold uppercase tracking-widest text-neutral-500">Balance</th>
                        <th class="px-6 py-4 text-sm font-bold uppercase tracking-widest text-neutral-500">Status</th>
                        <th class="px-6 py-4 text-sm font-bold uppercase tracking-widest text-neutral-500 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-neutral-50">
                    <tr v-for="loan in mockLoans" :key="loan.id" class="hover:bg-neutral-50 transition-colors">
                        <td class="px-6 py-4">
                            <div class="flex items-center space-x-3">
                                <div class="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center font-bold text-sm">
                                    {{ loan.name[0] }}
                                </div>
                                <span class="text-sm font-bold">{{ loan.name }}</span>
                            </div>
                        </td>
                        <td class="px-6 py-4 text-sm font-medium">₦{{ loan.amount }}</td>
                        <td class="px-6 py-4">
                            <p class="text-sm font-medium">₦{{ loan.monthly }}</p>
                            <p class="text-sm text-neutral-900 capitalize">{{ loan.tenure }} months</p>
                        </td>
                        <td class="px-6 py-4">
                            <div class="w-full max-w-[100px] space-y-1">
                                <div class="flex items-center justify-between text-sm font-bold">
                                    <span>{{ loan.paidPercent }}%</span>
                                </div>
                                <div class="h-1 bg-neutral-100 rounded-full overflow-hidden">
                                    <div class="h-full bg-black transition-all" :style="{ width: loan.paidPercent + '%' }"></div>
                                </div>
                            </div>
                        </td>
                        <td class="px-6 py-4">
                            <span 
                              class="px-2 py-0.5 rounded text-sm font-bold uppercase tracking-widest"
                              :class="loan.status === 'APPROVED' ? 'bg-black text-white' : 'bg-neutral-100 text-neutral-900'"
                            >
                                {{ loan.status }}
                            </span>
                        </td>
                        <td class="px-6 py-4 text-right">
                            <button class="text-sm font-bold hover:underline">View History</button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
  </div>
</template>

<script setup>
import { DollarSignIcon } from 'lucide-vue-next'

const showRequestModal = ref(false)

const mockLoans = [
    { id: 1, name: 'Alice Williams', amount: '450,000', monthly: '45,000', tenure: 10, paidPercent: 60, status: 'APPROVED' },
    { id: 2, name: 'Michael Chen', amount: '1,200,000', monthly: '100,000', tenure: 12, paidPercent: 20, status: 'APPROVED' },
    { id: 3, name: 'Sarah Konor', amount: '250,000', monthly: '50,000', tenure: 5, paidPercent: 0, status: 'PENDING' },
    { id: 4, name: 'James Carter', amount: '800,000', monthly: '80,000', tenure: 10, paidPercent: 90, status: 'APPROVED' },
]
</script>
