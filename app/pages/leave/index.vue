<template>
  <div class="space-y-10 font-sans">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold text-gray-900 tracking-tight">Leave Management</h1>
        <p class="text-base text-gray-500 mt-1 font-medium">Track your balances and submit time-off requests</p>
      </div>
      <UiBaseButton @click="showRequestModal = true">
        <PlusIcon class="w-4 h-4 mr-2" />
        <span>Request Leave</span>
      </UiBaseButton>
    </div>

    <!-- Balance Cards -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
      <div v-for="b in balanceList" :key="b.type" class="p-8 border border-gray-100 rounded-[2.5rem] bg-white transition-all hover:border-primary-light/30 group shadow-sm">
        <p class="text-sm font-bold text-gray-400 tracking-tight">{{ b.type }}</p>
        <div class="flex items-end justify-between mt-6">
          <h2 class="text-4xl font-bold text-gray-900 tracking-tight">{{ b.available }}</h2>
          <span class="text-sm font-bold text-primary mb-1 tracking-tight">Days left</span>
        </div>
        <div class="mt-8 h-1.5 w-full bg-gray-50 rounded-full overflow-hidden">
          <div class="h-full bg-primary transition-all duration-1000" :style="{ width: `${Math.min((b.used / (b.available + b.used)) * 100, 100)}%` }"></div>
        </div>
      </div>
    </div>

    <!-- My Requests -->
    <div class="border border-gray-100 rounded-[2.5rem] bg-white overflow-hidden shadow-sm">
      <div class="px-8 py-6 border-b border-gray-50 bg-gray-50/10">
        <h3 class="text-base font-bold text-gray-900 tracking-tight">My applications</h3>
      </div>
      <div class="divide-y divide-gray-50">
        <div v-for="r in leaveRequests" :key="r.id" class="px-8 py-6 flex items-center justify-between hover:bg-gray-50/50 cursor-pointer group transition-colors">
          <div class="flex items-center space-x-6">
             <div class="p-4 bg-primary-light/10 rounded-2xl group-hover:bg-primary-light/20 transition-colors">
                <CalendarIcon class="w-6 h-6 text-primary" />
             </div>
             <div>
                <p class="text-base font-bold text-gray-900 tracking-tight">{{ r.type }}</p>
                <p class="text-sm text-gray-400 font-semibold mt-1 tracking-tight">{{ r.range }} • {{ r.days }} days</p>
             </div>
          </div>
          <div class="flex items-center space-x-8">
            <span 
              class="px-4 py-1.5 rounded-full text-sm font-bold border"
              :class="r.status === 'APPROVED' ? 'bg-primary-light/10 text-primary border-primary-light/20' : 'bg-amber-50 text-amber-600 border-amber-100'"
            >
              {{ r.status?.toLowerCase() }}
            </span>
            <ChevronRightIcon class="w-5 h-5 text-gray-200 group-hover:text-primary transition-colors" />
          </div>
        </div>
        <div v-if="!leaveRequests.length" class="p-12 text-center text-gray-400 font-medium">
            No leave requests found.
        </div>
      </div>
    </div>

    <!-- Request Leave Drawer -->
    <UiSideDrawer
      :is-open="showRequestModal"
      title="Request Time Off"
      subtitle="Submit a new leave application for approval"
      @close="showRequestModal = false"
    >
      <div class="space-y-10">
        <div class="space-y-3">
          <label class="text-sm font-bold text-gray-700 px-1">Leave Type</label>
          <select class="block w-full bg-white border border-gray-200 rounded-2xl py-4 px-6 text-sm font-semibold text-gray-900 focus:outline-none focus:ring-4 focus:ring-primary-light/10 focus:border-primary transition-all">
            <option>Annual Leave</option>
            <option>Sick Leave</option>
            <option>Compassionate Leave</option>
          </select>
        </div>

        <div class="grid grid-cols-2 gap-8">
          <UiBaseInput label="Start Date" type="date" v-model="form.startDate" required />
          <UiBaseInput label="End Date" type="date" v-model="form.endDate" required />
        </div>

        <div class="space-y-3">
          <label class="text-sm font-bold text-gray-700 px-1">Reason (Optional)</label>
          <textarea 
            class="block w-full bg-white border border-gray-200 rounded-2xl py-4 px-6 text-sm font-semibold text-gray-900 focus:outline-none focus:ring-4 focus:ring-primary-light/10 focus:border-primary transition-all h-32" 
            placeholder="Briefly explain your request..."
            v-model="form.reason"
          ></textarea>
        </div>
      </div>

      <template #footer>
        <div class="flex items-center space-x-4">
          <UiBaseButton @click="showRequestModal = false" variant="secondary" block size="lg">Cancel</UiBaseButton>
          <UiBaseButton block size="lg">Submit Application</UiBaseButton>
        </div>
      </template>
    </UiSideDrawer>
  </div>
</template>

<script setup>
import { PlusIcon, CalendarIcon, ChevronRightIcon, XIcon } from 'lucide-vue-next'

const showRequestModal = ref(false)
const form = ref({
    startDate: '',
    endDate: '',
    reason: ''
})

const { balances, fetchBalances } = useGetLeaveBalances()
const { requests, fetchRequests } = useGetLeaveRequests()

const balanceList = computed(() => balances.value?.map(b => ({
  type: b.leaveType?.name || 'Annual',
  available: parseFloat(b.allocatedDays) - parseFloat(b.usedDays),
  used: parseFloat(b.usedDays)
})) || [])

const leaveRequests = computed(() => requests.value?.map(r => ({
  id: r.id,
  type: r.leaveType?.name || 'Leave Request',
  range: `${new Date(r.startDate).toLocaleDateString()} - ${new Date(r.endDate).toLocaleDateString()}`,
  days: r.numberOfDays,
  status: r.status
})) || [])

onMounted(() => {
  fetchBalances()
  fetchRequests()
})
</script>
