<template>
  <div class="max-w-4xl mx-auto space-y-12 py-10 font-sans">
    <div class="flex items-center space-x-6">
      <button @click="navigateTo('/payroll')" class="p-3 bg-white border border-gray-100 rounded-2xl text-gray-400 hover:text-primary hover:border-primary/30 transition-all shadow-sm">
        <ArrowLeftIcon class="w-6 h-6" />
      </button>
      <div>
        <h1 class="text-3xl font-bold text-gray-900 tracking-tight">Initiate Payroll</h1>
        <p class="text-base text-gray-500 mt-1 font-medium">Create a new payroll period for your organization's workforce.</p>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-12">
      <!-- Steps Navigation -->
      <div class="lg:col-span-1 space-y-8">
        <div class="relative">
          <div class="absolute left-6 top-10 bottom-10 w-0.5 bg-gray-100"></div>
          <div class="space-y-12">
            <div v-for="(s, i) in steps" :key="i" class="relative flex items-center space-x-6 group">
              <div 
                :class="[
                  'w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-sm z-10 transition-all duration-500 border-4 border-white shadow-md',
                  currentStep > i + 1 ? 'bg-green-500 text-white' : 
                  currentStep === i + 1 ? 'bg-primary text-white scale-110 ring-4 ring-primary-light/10' : 
                  'bg-gray-100 text-gray-400'
                ]"
              >
                <CheckIcon v-if="currentStep > i + 1" class="w-5 h-5" />
                <span v-else>{{ i + 1 }}</span>
              </div>
              <div class="flex-1">
                <p 
                  :class="[
                    'text-sm font-bold tracking-tight transition-colors duration-300',
                    currentStep >= i + 1 ? 'text-gray-900' : 'text-gray-400'
                  ]"
                >
                  {{ s.title }}
                </p>
                <p class="text-sm text-gray-400 font-medium mt-0.5 leading-tight">{{ s.desc }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Form Content -->
      <div class="lg:col-span-2">
        <div class="card p-10 bg-white border border-gray-100 rounded-[2.5rem] shadow-sm relative overflow-hidden">
          <div class="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
             <CreditCardIcon class="w-24 h-24 text-primary" />
          </div>

          <Transition name="fade" mode="out-in">
            <!-- Step 1: Configuration -->
            <div v-if="currentStep === 1" key="step1" class="space-y-10">
              <div class="space-y-8">
                <div class="space-y-3">
                  <label class="text-sm font-bold text-gray-700 px-1">Subsidiary / Entity</label>
                  <select 
                    v-model="form.subsidiaryId"
                    class="block w-full bg-gray-50/50 border border-transparent focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 rounded-2xl py-4.5 px-6 text-sm font-bold text-gray-900 transition-all outline-none"
                  >
                    <option value="" disabled>Select entity</option>
                    <option v-for="s in subsidiaries" :key="s.id" :value="s.id">{{ s.name }}</option>
                  </select>
                </div>

                <div class="grid grid-cols-2 gap-8">
                  <div class="space-y-3">
                    <label class="text-sm font-bold text-gray-700 px-1">Month</label>
                    <select 
                      v-model="form.month"
                      class="block w-full bg-gray-50/50 border border-transparent focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 rounded-2xl py-4.5 px-6 text-sm font-bold text-gray-900 transition-all outline-none"
                    >
                      <option v-for="m in months" :key="m" :value="m">{{ m }}</option>
                    </select>
                  </div>
                  <div class="space-y-3">
                    <label class="text-sm font-bold text-gray-700 px-1">Year</label>
                    <select 
                      v-model="form.year"
                      class="block w-full bg-gray-50/50 border border-transparent focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 rounded-2xl py-4.5 px-6 text-sm font-bold text-gray-900 transition-all outline-none"
                    >
                      <option v-for="y in years" :key="y" :value="y">{{ y }}</option>
                    </select>
                  </div>
                </div>

                <div class="space-y-4">
                  <label class="text-sm font-bold text-gray-700 px-1">Payment Cycle</label>
                  <div class="grid grid-cols-2 gap-4">
                    <button 
                      v-for="cycle in cycles" 
                      :key="cycle.id"
                      type="button"
                      @click="form.cycle = cycle.id"
                      :class="[
                        'p-6 border-2 rounded-2xl flex flex-col items-center justify-center space-y-3 transition-all duration-300',
                        form.cycle === cycle.id ? 'border-primary bg-primary-light/5 text-primary shadow-lg shadow-primary/5' : 'border-gray-100 bg-white text-gray-400 hover:border-gray-200'
                      ]"
                    >
                      <component :is="cycle.icon" class="w-8 h-8" />
                      <span class="text-sm font-bold">{{ cycle.name }}</span>
                    </button>
                  </div>
                </div>
              </div>

              <div class="pt-6">
                <UiBaseButton @click="nextStep" block size="lg" :disabled="!form.subsidiaryId" class="h-14">
                  Continue to Data Review
                  <ArrowRightIcon class="ml-2 w-5 h-5" />
                </UiBaseButton>
              </div>
            </div>

            <!-- Step 2: Data Review -->
            <div v-else-if="currentStep === 2" key="step2" class="space-y-10">
              <div class="p-8 bg-amber-50 rounded-[2.5rem] border border-amber-100 flex items-start space-x-5">
                 <div class="p-3 bg-amber-100 rounded-2xl">
                    <AlertTriangleIcon class="w-6 h-6 text-amber-700" />
                 </div>
                 <div>
                    <h4 class="text-base font-bold text-amber-900 tracking-tight">System validation check</h4>
                    <p class="text-sm text-amber-700 font-medium mt-1 leading-relaxed">
                        We've identified <span class="font-bold underline">12 employees</span> in this subsidiary with incomplete payroll metadata (missing bank details or tax IDs). These will be highlighted in the draft.
                    </p>
                 </div>
              </div>

              <div class="space-y-6">
                <div class="flex items-center justify-between px-1">
                    <h4 class="text-sm font-bold text-gray-900 tracking-tight">Bulk Adjustments</h4>
                    <span class="text-xs font-bold text-gray-400">Optional</span>
                </div>
                <div class="p-12 border-2 border-dashed border-gray-100 rounded-[2.5rem] flex flex-col items-center justify-center space-y-5 hover:border-primary/40 hover:bg-primary-light/5 transition-all group cursor-pointer">
                  <div class="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-300 group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                     <UploadIcon class="w-8 h-8" />
                  </div>
                  <div class="text-center">
                    <p class="text-sm font-bold text-gray-900">Upload adjustment sheet</p>
                    <p class="text-sm text-gray-400 font-medium mt-1 italic leading-tight">Drag and drop CSV for bonuses, penalties or loan deductions</p>
                  </div>
                </div>
              </div>

              <div class="flex items-center space-x-4 pt-6">
                <UiBaseButton @click="prevStep" variant="secondary" block size="lg" class="h-14">Back</UiBaseButton>
                <UiBaseButton @click="nextStep" block size="lg" class="h-14">Next: Review Summary</UiBaseButton>
              </div>
            </div>

            <!-- Step 3: Summary -->
            <div v-else key="step3" class="space-y-10">
              <div class="space-y-8">
                <div class="bg-gray-50 rounded-[2.5rem] p-10 space-y-8 border border-gray-100/50">
                  <div class="flex items-center justify-between border-b border-gray-100 pb-6">
                    <span class="text-sm font-bold text-gray-400 tracking-tight">Subsidiary Entity</span>
                    <span class="text-base font-bold text-gray-900 tracking-tight">{{ selectedSubsidiaryName }}</span>
                  </div>
                  <div class="flex items-center justify-between border-b border-gray-100 pb-6">
                    <span class="text-sm font-bold text-gray-400 tracking-tight">Processing Period</span>
                    <span class="text-base font-bold text-gray-900 tracking-tight">{{ form.month }}, {{ form.year }}</span>
                  </div>
                  <div class="flex items-center justify-between">
                    <span class="text-sm font-bold text-gray-400 tracking-tight">Cycle Type</span>
                    <span class="text-sm font-bold text-primary bg-primary-light/10 px-4 py-1.5 rounded-full border border-primary-light/20">{{ form.cycle }}</span>
                  </div>
                </div>

                <div class="p-8 bg-gray-900 rounded-[2rem] text-white relative overflow-hidden shadow-xl">
                  <div class="absolute top-0 right-0 p-8 opacity-10">
                     <TrendingUpIcon class="w-20 h-20" />
                  </div>
                  <div class="flex items-center justify-between relative z-10">
                    <div>
                      <h4 class="text-lg font-bold tracking-tight">Estimated Liability</h4>
                      <p class="text-sm text-gray-400 font-medium mt-1">Gross disbursement estimation</p>
                    </div>
                    <div class="text-right">
                       <span class="text-3xl font-black tracking-tight">₦0.00</span>
                       <p class="text-xs font-bold text-gray-500 mt-1 uppercase tracking-widest">Pending Calculation</p>
                    </div>
                  </div>
                </div>
              </div>

              <div class="flex items-center space-x-4 pt-6">
                <UiBaseButton @click="prevStep" variant="secondary" block size="lg" class="h-14">Back</UiBaseButton>
                <UiBaseButton @click="handleInitiate" :disabled="loading" block size="lg" class="h-14">
                  <Loader2Icon v-if="loading" class="w-5 h-5 animate-spin mr-2" />
                  <span>{{ loading ? 'Initiating Period...' : 'Initiate Payroll' }}</span>
                </UiBaseButton>
              </div>
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { 
  ArrowLeftIcon, 
  ArrowRightIcon, 
  CheckIcon, 
  CreditCardIcon, 
  CalendarIcon, 
  RefreshCwIcon,
  UploadIcon,
  AlertTriangleIcon,
  Loader2Icon,
  TrendingUpIcon
} from 'lucide-vue-next'
import { usePayroll } from '@/composables/modules/payroll/usePayroll'

const { subsidiaries, loading, initiatePayroll, fetchSubsidiaries } = usePayroll()
const uiStore = useUiStore()

const currentStep = ref(1)
const steps = [
  { title: 'Configuration', desc: 'Define period & entity' },
  { title: 'Data Review', desc: 'Validations & adjustments' },
  { title: 'Confirmation', desc: 'Initiate disbursement' }
]

const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const years = [2024, 2025, 2026]
const cycles = [
  { id: 'MONTHLY', name: 'Regular Monthly', icon: CalendarIcon },
  { id: 'OFF_CYCLE', name: 'Off-cycle Run', icon: RefreshCwIcon }
]

const form = ref({
  subsidiaryId: '',
  month: months[new Date().getMonth()],
  year: new Date().getFullYear(),
  cycle: 'MONTHLY'
})

onMounted(() => {
  fetchSubsidiaries()
})

const selectedSubsidiaryName = computed(() => {
  const s = subsidiaries.value?.find(i => i.id === form.value.subsidiaryId)
  return s ? s.name : 'Not selected'
})

const nextStep = () => currentStep.value++
const prevStep = () => currentStep.value--

const handleInitiate = async () => {
  try {
    await initiatePayroll(form.value)
    uiStore.showToast("Excellent! You've successfully initiated the payroll period for " + selectedSubsidiaryName.value + ".", 'success', 'Period Initiated')
    navigateTo('/payroll')
  } catch (err) {
    const msg = err?.response?.data?.message || "We couldn't initiate the payroll period at this time. Please check the configuration and try again."
    uiStore.showToast(msg, 'error', 'Initiation Failed')
  }
}
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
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
