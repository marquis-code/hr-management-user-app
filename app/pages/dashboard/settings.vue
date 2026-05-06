<template>
  <div class="space-y-10">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-black tracking-tight">System settings</h1>
        <p class="text-sm text-neutral-500 mt-1 font-medium">Configure global system behavior and subsidiary-wide policies</p>
      </div>
      <button 
        @click="handleSave"
        :disabled="saving"
        class="px-8 py-3 bg-black text-white text-sm font-black rounded-2xl hover:bg-gray-800 transition-all active:scale-95 flex items-center space-x-2"
      >
        <SaveIcon class="w-4 h-4" />
        <span>{{ saving ? 'Saving...' : 'Save Changes' }}</span>
      </button>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-10">
      <!-- Sidebar Navigation -->
      <div class="lg:col-span-1 space-y-2">
        <button 
          v-for="tab in tabs" 
          :key="tab.id"
          @click="activeTab = tab.id"
          class="w-full flex items-center space-x-4 p-4 rounded-2xl transition-all duration-300 text-left group"
          :class="activeTab === tab.id ? 'bg-black text-white' : 'hover:bg-gray-50 text-gray-500'"
        >
          <div :class="[
            'p-2 rounded-xl transition-colors',
            activeTab === tab.id ? 'bg-white/10' : 'bg-gray-50 group-hover:bg-white'
          ]">
            <component :is="tab.icon" class="w-4 h-4" />
          </div>
          <div class="space-y-0.5">
            <p class="text-sm font-black tracking-tight">{{ tab.label }}</p>
            <p class="text-sm font-medium opacity-60 tracking-tight">{{ tab.description }}</p>
          </div>
        </button>
      </div>

      <!-- Settings Content -->
      <div class="lg:col-span-2">
        <div class="card p-10 border border-gray-100 rounded-[2.5rem] bg-white  space-y-10">
          
          <!-- General Settings -->
          <div v-if="activeTab === 'general'" class="space-y-8">
            <div class="space-y-1">
              <h3 class="text-lg font-black text-black tracking-tight">Subsidiary branding</h3>
              <p class="text-sm text-gray-400 font-medium">Configure the visual identity for this subsidiary branch</p>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <UiBaseInput label="Subsidiary name" v-model="settings.subsidiaryName" placeholder="e.g. Capital Field Energy" />
              <UiBaseSelect 
                label="Primary currency" 
                v-model="settings.currency" 
                :options="[
                  { label: 'Nigerian Naira (₦)', value: 'NGN' },
                  { label: 'US Dollar ($)', value: 'USD' },
                  { label: 'British Pound (£)', value: 'GBP' }
                ]"
              />
            </div>

            <div class="space-y-6 pt-6 border-t border-gray-50">
              <div class="space-y-1">
                <h4 class="text-sm font-black text-black">Regional settings</h4>
                <p class="text-sm text-gray-400 font-medium">Timezone and localization preferences</p>
              </div>
              <UiBaseSelect 
                label="System Timezone" 
                v-model="settings.timezone" 
                :options="[
                  { label: '(GMT+01:00) West Central Africa', value: 'WAT' },
                  { label: '(GMT+00:00) Greenwich Mean Time', value: 'GMT' },
                  { label: '(GMT-05:00) Eastern Time', value: 'EST' }
                ]"
              />
            </div>
          </div>

          <!-- Notification Settings -->
          <div v-if="activeTab === 'notifications'" class="space-y-8">
             <div class="space-y-1">
              <h3 class="text-lg font-black text-black tracking-tight">System alerts</h3>
              <p class="text-sm text-gray-400 font-medium">Configure automated notification triggers</p>
            </div>

            <div class="space-y-4">
              <div v-for="notif in notificationSettings" :key="notif.id" class="flex items-center justify-between p-6 bg-gray-50 rounded-[1.5rem] border border-gray-100/50">
                <div class="space-y-1">
                  <p class="text-sm font-black text-black tracking-tight">{{ notif.label }}</p>
                  <p class="text-sm text-gray-400 font-medium tracking-tight">{{ notif.description }}</p>
                </div>
                <label class="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" v-model="notif.enabled" class="sr-only peer">
                  <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-black"></div>
                </label>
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
  SettingsIcon, 
  BellIcon, 
  ShieldIcon, 
  GlobeIcon, 
  SaveIcon,
  CreditCardIcon
} from 'lucide-vue-next'

const uiStore = useUiStore()
const activeTab = ref('general')
const saving = ref(false)

const tabs = [
  { id: 'general', label: 'General', description: 'Core system identity', icon: GlobeIcon },
  { id: 'notifications', label: 'Notifications', description: 'Alerting preferences', icon: BellIcon },
  { id: 'security', label: 'Security', description: 'Access and protocols', icon: ShieldIcon },
  { id: 'billing', label: 'Subscription', description: 'Plan and usage', icon: CreditCardIcon },
]

const settings = ref({
  subsidiaryName: 'Capital Field Group',
  currency: 'NGN',
  timezone: 'WAT',
})

const notificationSettings = ref([
  { id: 'payroll_processed', label: 'Payroll processing completion', description: 'Alert HR managers when monthly payroll is finalized', enabled: true },
  { id: 'leave_requested', label: 'Leave request submission', description: 'Notify supervisors immediately on new leave applications', enabled: true },
  { id: 'performance_review', label: 'Performance cycle alerts', description: 'Reminder for upcoming quarterly reviews', enabled: false },
])

const handleSave = async () => {
  saving.value = true
  // Mock API call
  await new Promise(r => setTimeout(r, 1500))
  saving.value = false
  uiStore.showToast('System settings updated successfully', 'success')
}
</script>
