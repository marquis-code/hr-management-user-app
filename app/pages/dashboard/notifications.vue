<template>
  <div class="max-w-4xl mx-auto space-y-8">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-black tracking-tight">Notifications</h1>
        <p class="text-sm text-neutral-500 mt-1 font-medium">Stay updated with system activities and alerts</p>
      </div>
      <button 
        v-if="unreadCount > 0"
        @click="markAllAsRead"
        class="text-sm font-bold text-neutral-900 hover:underline px-4 py-2 bg-white rounded-xl border border-gray-100 "
      >
        Mark all as read
      </button>
    </div>

    <div v-if="loading" class="space-y-4">
      <div v-for="i in 5" :key="i" class="h-24 bg-gray-50 rounded-3xl animate-pulse"></div>
    </div>

    <div v-else-if="notifications.length === 0" class="flex flex-col items-center justify-center py-20 space-y-4 bg-white rounded-[2.5rem] border border-gray-100 ">
      <div class="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center">
        <BellOffIcon class="w-8 h-8 text-gray-300" />
      </div>
      <div class="text-center">
        <p class="text-sm font-bold text-black">No notifications yet</p>
        <p class="text-sm text-gray-400 font-bold mt-1">We'll notify you when something important happens.</p>
      </div>
    </div>

    <div v-else class="space-y-4">
      <div 
        v-for="notification in notifications" 
        :key="notification.id"
        class="card p-6 border border-gray-100 rounded-[2rem] bg-white transition-all group relative overflow-hidden"
        :class="{ 'opacity-60': notification.isRead }"
      >
        <div v-if="!notification.isRead" class="absolute left-0 top-0 bottom-0 w-1 bg-black"></div>
        
        <div class="flex items-start justify-between">
          <div class="flex items-start space-x-5">
            <div 
              class="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 border border-gray-100/50"
              :class="getTypeStyles(notification.type)"
            >
              <component :is="getIcon(notification.type)" class="w-5 h-5" />
            </div>
            <div class="space-y-1">
              <div class="flex items-center space-x-3">
                <h3 class="text-sm font-bold text-black tracking-tight">{{ notification.title }}</h3>
                <span v-if="!notification.isRead" class="w-1.5 h-1.5 bg-black rounded-full"></span>
              </div>
              <p class="text-sm text-neutral-500 leading-relaxed max-w-2xl">{{ notification.message }}</p>
              <div class="flex items-center space-x-4 pt-2 text-sm font-black text-gray-400 tracking-tight">
                <span class="flex items-center space-x-1.5">
                  <ClockIcon class="w-3 h-3 opacity-50" />
                  <span>{{ formatTime(notification.createdAt) }}</span>
                </span>
                <span class="opacity-30">•</span>
                <span class="uppercase tracking-widest text-sm">{{ notification.type }}</span>
              </div>
            </div>
          </div>
          
          <button 
            v-if="!notification.isRead"
            @click="markAsRead(notification.id)"
            class="p-2 hover:bg-gray-50 rounded-xl transition-colors opacity-0 group-hover:opacity-100"
          >
            <CheckIcon class="w-4 h-4 text-black" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { 
  BellOffIcon, 
  ClockIcon, 
  CheckIcon, 
  AlertCircleIcon, 
  CalendarIcon, 
  CreditCardIcon, 
  UserIcon,
  ShieldIcon
} from 'lucide-vue-next'
import { useGetNotifications } from '@/composables/modules/notifications/useGetNotifications'

const { notifications, loading, fetchNotifications, markAsRead } = useGetNotifications()

const unreadCount = computed(() => notifications.value.filter(n => !n.isRead).length)

onMounted(() => {
  fetchNotifications()
})

const getIcon = (type) => {
  switch (type) {
    case 'PAYROLL': return CreditCardIcon
    case 'LEAVE_REQUEST': return CalendarIcon
    case 'SYSTEM': return ShieldIcon
    case 'PERFORMANCE': return UserIcon
    default: return AlertCircleIcon
  }
}

const getTypeStyles = (type) => {
  switch (type) {
    case 'PAYROLL': return 'bg-green-50 text-green-600'
    case 'LEAVE_REQUEST': return 'bg-amber-50 text-amber-600'
    case 'SYSTEM': return 'bg-blue-50 text-blue-600'
    default: return 'bg-gray-50 text-gray-600'
  }
}

const formatTime = (date) => {
  const d = new Date(date)
  const now = new Date()
  const diff = now - d
  
  if (diff < 60000) return 'Just now'
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`
  return d.toLocaleDateString()
}

const markAllAsRead = async () => {
  const unread = notifications.value.filter(n => !n.isRead)
  for (const n of unread) {
    await markAsRead(n.id)
  }
}
</script>
