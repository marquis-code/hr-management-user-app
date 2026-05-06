<template>
  <div class="space-y-8">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-black tracking-tight">Authorization center</h1>
        <p class="text-sm text-neutral-500 mt-1 font-medium">Maker-Checker authorization center for all subsidiaries</p>
      </div>
      <div class="px-4 py-2 bg-amber-50 text-amber-600 text-sm font-black rounded-full border border-amber-100 flex items-center space-x-2 ">
        <div class="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse "></div>
        <span class="tracking-tight">{{ pendingCount }} pending tasks</span>
      </div>
    </div>

    <!-- Pending Approvals -->
    <div class="card border border-gray-100 rounded-[2.5rem] bg-white overflow-hidden shadow-sm">
      <div class="p-8 border-b border-gray-50 flex items-center justify-between bg-gray-50/10">
        <h3 class="text-base font-bold text-gray-900 tracking-tight">Authorization queue</h3>
        <select v-model="selectedSubsidiary" class="px-5 py-2.5 bg-white border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/5 rounded-xl transition-all duration-300 text-sm font-bold tracking-tight outline-none cursor-pointer w-52">
          <option value="all">All subsidiaries</option>
          <option v-for="s in subsidiaries" :key="s.id" :value="s.id">{{ s.name }}</option>
        </select>
      </div>

      <div v-if="loading" class="p-24 flex flex-col items-center justify-center space-y-4">
          <Loader2Icon class="w-10 h-10 animate-spin text-primary opacity-20" />
          <p class="text-sm font-bold text-gray-400">Fetching pending authorizations...</p>
      </div>

      <div v-else-if="!requests.length" class="p-32 flex flex-col items-center justify-center text-center space-y-6">
          <div class="w-20 h-20 bg-gray-50 rounded-[2rem] flex items-center justify-center">
              <ShieldCheckIcon class="w-10 h-10 text-gray-200" />
          </div>
          <div class="space-y-2 max-w-xs">
              <h4 class="text-lg font-bold text-gray-900">Queue is empty</h4>
              <p class="text-sm text-gray-400 font-medium">All administrative actions have been processed. No pending tasks require your attention.</p>
          </div>
      </div>

      <div v-else class="divide-y divide-gray-50">
        <div v-for="request in requests" :key="request.id" class="p-10 hover:bg-neutral-50/50 transition-all group">
          <div class="flex items-start justify-between">
            <div class="space-y-6 flex-1">
              <div class="flex items-center space-x-4">
                <span class="px-3 py-1 bg-primary/10 text-primary text-sm font-bold rounded-lg tracking-tight capitalize">{{ request.action.toLowerCase() }}</span>
                <span class="text-lg font-bold text-gray-900 tracking-tight">{{ request.targetEntity }}</span>
                <div class="h-4 w-px bg-gray-100"></div>
                <span class="text-sm font-bold text-gray-400 tracking-tight">{{ request.subsidiary }}</span>
              </div>
              <div class="bg-gray-50/50 rounded-[2rem] p-8 border border-gray-100/50">
                <div class="grid grid-cols-2 md:grid-cols-3 gap-8">
                  <div v-for="(val, key) in request.payload" :key="key">
                    <p class="text-sm font-bold text-gray-400 tracking-tight mb-1 capitalize">{{ key.replace(/([A-Z])/g, ' $1').toLowerCase() }}</p>
                    <p class="text-base font-bold text-gray-900 tracking-tight">{{ val }}</p>
                  </div>
                </div>
              </div>
              <div class="flex items-center space-x-6 text-sm font-bold text-gray-400 tracking-tight">
                <span class="flex items-center space-x-2">
                   <div class="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-sm font-bold">{{ request.makerName?.[0] }}</div>
                   <span>Maker: {{ request.makerName }}</span>
                </span>
                <span class="opacity-30">•</span>
                <span class="flex items-center space-x-2">
                    <CalendarIcon class="w-4 h-4" />
                    <span>{{ request.createdAt }}</span>
                </span>
              </div>
            </div>
            <div class="flex flex-col space-y-3 ml-12">
              <button @click="approve(request.id)" class="px-10 py-4 bg-gray-900 text-white text-sm font-bold rounded-2xl hover:bg-black transition-all active:scale-95 shadow-lg shadow-black/5">Approve</button>
              <button @click="reject(request.id)" class="px-10 py-4 bg-white border border-gray-100 text-gray-400 text-sm font-bold rounded-2xl hover:bg-gray-50 hover:text-gray-900 transition-all active:scale-95">Reject</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Loader2Icon, CalendarIcon, ShieldCheckIcon } from 'lucide-vue-next'
import { useApprovals } from '@/composables/modules/useApprovals'

const { loading, requests, fetchPendingRequests, approveRequest, rejectRequest } = useApprovals()
const selectedSubsidiary = ref('all')
const uiStore = useUiStore()

const subsidiaries = [
  { id: '1', name: 'CF Finance' }, { id: '2', name: 'CF Tech' },
  { id: '3', name: 'CF Logistics' }, { id: '4', name: 'CF Real Estate' }
]

const approve = async (id) => {
  try {
    await approveRequest(id)
    uiStore.showToast('Action approved successfully', 'success')
    await fetchPendingRequests()
  } catch (err) {
    uiStore.showToast('Failed to approve action', 'error')
  }
}

const reject = async (id) => {
  try {
    await rejectRequest(id)
    uiStore.showToast('Action rejected', 'info')
    await fetchPendingRequests()
  } catch (err) {
    uiStore.showToast('Failed to reject action', 'error')
  }
}

const pendingCount = computed(() => requests.value.length)

onMounted(() => {
  fetchPendingRequests()
})
</script>
