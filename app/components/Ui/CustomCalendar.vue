<template>
  <div class="calendar-container bg-white text-gray-900 h-full flex flex-col font-sans select-none overflow-hidden">
    <!-- Calendar Header -->
    <header class="flex items-center justify-between px-8 py-4 border-b border-gray-50 bg-white sticky top-0 z-[60]">
      <div class="flex items-center gap-4">
        <button 
          @click="goToToday"
          class="px-5 py-2 rounded-xl bg-white hover:bg-gray-50 text-sm font-black uppercase tracking-widest transition-all border border-gray-100"
        >
          Today
        </button>
        <div class="flex items-center bg-white rounded-xl overflow-hidden border border-gray-100 ml-1">
          <button @click="navigate(-1)" class="p-2.5 hover:bg-gray-50 text-gray-400 hover:text-black transition-colors">
            <ChevronLeft :size="16" />
          </button>
          <div class="relative">
            <button 
              @click.stop="toggleDatePicker" 
              class="px-6 py-2 min-w-[160px] text-sm font-black uppercase tracking-widest hover:bg-gray-50 flex items-center justify-center gap-3 border-x border-gray-100 transition-colors"
            >
              {{ formattedCurrentRange }}
              <ChevronDown :size="12" class="transition-transform duration-200" :class="{ 'rotate-180': isDatePickerOpen }" />
            </button>
            
            <!-- Mini Calendar Dropdown -->
            <div 
              v-if="isDatePickerOpen" 
              v-click-outside="() => isDatePickerOpen = false"
              class="absolute top-full left-0 mt-4 w-[520px] bg-white border border-gray-100 rounded-[2rem] p-8 z-[100]"
            >
              <div class="flex gap-12">
                <DatePickerPanel 
                  :month-offset="0" 
                  :current-date="currentDate" 
                  @select="selectDate"
                />
                <DatePickerPanel 
                  :month-offset="1" 
                  :current-date="currentDate" 
                  @select="selectDate"
                />
              </div>
              <div class="mt-8 pt-6 border-t border-gray-50 flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
                <button 
                  v-for="shortcut in dateShortcuts" 
                  :key="shortcut.label"
                  @click="useShortcut(shortcut)"
                  class="px-4 py-2 rounded-full bg-white hover:bg-black hover:text-white text-sm font-black uppercase tracking-widest text-gray-400 border border-gray-100 transition-all"
                >
                  {{ shortcut.label }}
                </button>
              </div>
            </div>
          </div>
          <button @click="navigate(1)" class="p-2.5 hover:bg-gray-50 text-gray-400 hover:text-black transition-colors">
            <ChevronRight :size="16" />
          </button>
        </div>
      </div>

      <div class="flex items-center gap-4">
        <button 
          @click="$emit('toggle-maximize')" 
          class="p-2.5 text-gray-300 hover:text-black hover:bg-gray-50 rounded-xl transition-all"
        >
          <Maximize2 v-if="!isMaximized" :size="18" />
          <Minimize2 v-else :size="18" />
        </button>

        <div class="relative h-10">
          <button 
            @click.stop="isViewSelectorOpen = !isViewSelectorOpen"
            class="h-full px-5 rounded-xl bg-white hover:bg-gray-50 border border-gray-100 text-sm font-black uppercase tracking-widest flex items-center gap-3 min-w-[120px] transition-all"
          >
            {{ currentViewLabel }} <ChevronDown :size="12" class="text-gray-300" />
          </button>
          
          <div v-if="isViewSelectorOpen" v-click-outside="() => isViewSelectorOpen = false" class="absolute right-0 top-full mt-3 w-52 bg-white border border-gray-50 rounded-2xl p-2 z-[100]">
            <button 
              v-for="v in views" :key="v.id"
              @click="setView(v.id)"
              class="w-full flex items-center gap-4 px-4 py-3 text-sm font-black uppercase tracking-widest rounded-xl hover:bg-black hover:text-white transition-all text-gray-400"
              :class="{ 'bg-gray-50 text-black': currentView === v.id }"
            >
              <component :is="v.icon" :size="14" />
              {{ v.label }}
            </button>
          </div>
        </div>

        <button class="h-10 px-8 rounded-xl bg-black text-white text-sm font-black uppercase tracking-[0.2em] flex items-center gap-3 hover:bg-gray-800 transition-all active:scale-95">
          New Event
        </button>
      </div>
    </header>

    <!-- Main Content Area -->
    <main class="flex-grow flex flex-col relative overflow-hidden bg-white">
      <div class="flex-grow overflow-auto scrollbar-thin relative" ref="mainScroll">
        <!-- Month View -->
        <div v-if="currentView === 'month'" class="h-full flex flex-col min-w-[1000px]">
           <div class="grid grid-cols-7 border-b border-gray-50 sticky top-0 bg-white/80 backdrop-blur-md z-20">
             <div v-for="d in ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']" :key="d" class="py-4 text-center text-sm font-black text-gray-300 uppercase tracking-widest">{{ d }}</div>
           </div>
           <div class="flex-grow grid grid-cols-7 grid-rows-6 min-h-[800px]">
             <div 
               v-for="d in monthDays" :key="d.date.getTime()"
               class="border-r border-b border-gray-50 p-4 flex flex-col gap-2 overflow-hidden transition-all last:border-r-0 hover:bg-gray-50/30 group/day"
               :class="{ 'opacity-20': !d.isCurrentMonth, 'bg-gray-50/50': d.isToday }"
             >
               <div class="flex justify-between items-center mb-2">
                 <span class="text-sm font-black" :class="{ 'bg-black text-white w-7 h-7 flex items-center justify-center rounded-lg': d.isToday }">{{ d.date.getDate() }}</span>
                 <span v-if="d.appointments.length" class="text-sm font-black text-gray-300 group-hover/day:text-black">{{ d.appointments.length }} EVENTS</span>
               </div>
               <div class="flex flex-col gap-1.5">
                <div 
                  v-for="apt in d.appointments.slice(0, 3)" :key="apt.id" 
                  class="px-3 py-1.5 rounded-lg text-sm truncate font-black uppercase tracking-tight flex items-center gap-2 transition-all hover:translate-x-1 cursor-pointer border border-transparent" 
                  :style="{ backgroundColor: '#00000005', color: '#000000', borderLeftColor: '#000000' }"
                  @click.stop="$emit('select-appointment', apt)"
                >
                  <span class="opacity-40">{{ apt.startTime }}</span> {{ apt.clientName }}
                </div>
                <div v-if="d.appointments.length > 3" class="text-sm text-gray-400 font-black uppercase tracking-widest pl-1">+{{ d.appointments.length - 3 }} MORE</div>
               </div>
             </div>
           </div>
        </div>

        <!-- Day/3-Day/Week Grid View -->
        <div v-else class="flex flex-col min-w-full h-full">
           <!-- Headers -->
           <div class="flex sticky top-0 z-[40] bg-white/80 backdrop-blur-md border-b border-gray-50 pl-20">
              <div 
                v-for="day in visibleDays" :key="day.getTime()"
                class="flex-1 min-w-[200px] border-r border-gray-50 py-5 flex flex-col items-center gap-1"
                :class="{ 'bg-gray-50/30': isToday(day) }"
              >
                <span class="text-sm font-black text-gray-300 uppercase tracking-widest">{{ formatDayOfWeek(day) }}</span>
                <span class="text-lg font-black tracking-tighter" :class="{ 'text-black': isToday(day) }">{{ day.getDate() }} {{ formatMonthShort(day) }}</span>
              </div>
           </div>

           <div class="flex relative flex-grow overflow-visible">
              <!-- Time Sidebar -->
              <div class="w-20 flex-shrink-0 bg-white border-r border-gray-50 z-30">
                <div v-for="hour in 24" :key="hour-1" class="h-24 border-b border-gray-50/50 relative px-4 flex items-start pt-2">
                  <span class="text-sm font-black text-gray-300 uppercase tracking-tighter">
                    {{ formatHour(hour - 1) }}
                  </span>
                </div>
              </div>

              <!-- Content Columns -->
              <div class="flex flex-grow relative overflow-visible h-fit min-h-full">
                 <!-- Background Lines -->
                 <div class="absolute inset-0 z-0 pointer-events-none">
                    <div v-for="hour in 24" :key="hour-1" class="h-24 border-b border-gray-50/50 relative"></div>
                 </div>

                 <!-- Columns -->
                  <div 
                    v-for="day in visibleDays" :key="day.getTime()"
                    class="flex-1 min-w-[200px] border-r border-gray-50 relative h-[2304px]"
                    :class="{ 'bg-gray-50/10': isToday(day) }"
                  >
                    <!-- Current Time Line -->
                    <div 
                      v-if="isToday(day)"
                      class="absolute left-0 right-0 z-[45] pointer-events-none flex items-center"
                      :style="{ top: currentTimeOffsetInGrid + 'px' }"
                    >
                      <div class="w-2 h-2 rounded-full bg-black ml-[-4px]"></div>
                      <div class="h-px flex-grow bg-black"></div>
                    </div>

                    <!-- Appointments -->
                    <div 
                      v-for="apt in getAppointmentsForDay(day)" :key="apt.id"
                      class="appointment-card absolute p-4 rounded-2xl border border-gray-100 cursor-pointer transition-all z-20 hover:z-[40] animate-in fade-in slide-in-from-top-1 duration-300"
                      :style="getAppointmentStyle(apt)"
                      @click.stop="$emit('select-appointment', apt)"
                    >
                      <div class="flex justify-between items-start mb-2 text-sm font-black uppercase tracking-widest flex-wrap gap-2">
                        <span class="opacity-40">{{ apt.startTime }} - {{ apt.endTime }}</span>
                        <span class="px-2 py-0.5 border border-gray-100 rounded text-gray-400">{{ apt.status }}</span>
                      </div>
                      <div class="text-sm font-black uppercase tracking-tight text-black mb-1 truncate">{{ apt.clientName }}</div>
                      <div class="text-sm font-bold opacity-60 flex items-center gap-2 mt-2">
                        <span class="w-1.5 h-1.5 rounded-full shrink-0 bg-black"></span>
                        <span class="truncate uppercase tracking-wider">{{ apt.serviceName }}</span>
                      </div>
                    </div>
                  </div>
              </div>
           </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'
import { 
  ChevronLeft, 
  ChevronRight, 
  ChevronDown, 
  Calendar,
  LayoutGrid,
  Columns as Columns2,
  Target,
  Maximize2,
  Minimize2
} from 'lucide-vue-next'

const props = defineProps({
  appointments: {
    type: Array as () => any[],
    default: () => []
  },
  isMaximized: {
    type: Boolean,
    default: false
  },
  modelValue: {
    type: Date,
    default: () => new Date()
  }
})

const emit = defineEmits(['select-appointment', 'update:modelValue', 'toggle-maximize', 'update-date'])

// State
const currentDate = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})
const currentView = ref('day')
const isDatePickerOpen = ref(false)
const isViewSelectorOpen = ref(false)
const currentTime = ref(new Date())
const mainScroll = ref<HTMLElement | null>(null)

// Views configuration
const views = [
  { id: 'day', label: 'Day view', icon: Calendar },
  { id: '3day', label: '3 day view', icon: Columns2 },
  { id: 'week', label: 'Week view', icon: LayoutGrid },
  { id: 'month', label: 'Month view', icon: Target },
]

const currentViewLabel = computed(() => views.find(v => v.id === currentView.value)?.label.toUpperCase() || 'VIEW')

const visibleDays = computed(() => {
  const days = []
  const start = new Date(currentDate.value)
  start.setHours(0,0,0,0)
  
  if (currentView.value === 'day') {
    days.push(new Date(start))
  } else if (currentView.value === '3day') {
    for (let i = 0; i < 3; i++) {
      const d = new Date(start)
      d.setDate(start.getDate() + i)
      days.push(d)
    }
  } else if (currentView.value === 'week') {
    const day = start.getDay()
    const diff = start.getDate() - day + (day === 0 ? -6 : 1)
    const monday = new Date(start)
    monday.setDate(diff)
    for (let i = 0; i < 7; i++) {
      const d = new Date(monday)
      d.setDate(monday.getDate() + i)
      days.push(d)
    }
  }
  return days
})

const monthDays = computed(() => {
  const year = currentDate.value.getFullYear()
  const month = currentDate.value.getMonth()
  const firstDay = new Date(year, month, 1)
  
  let start = new Date(firstDay)
  const day = start.getDay()
  const diff = start.getDate() - day + (day === 0 ? -6 : 1)
  start.setDate(diff)
  
  const days = []
  for (let i = 0; i < 42; i++) {
    const d = new Date(start)
    d.setDate(start.getDate() + i)
    days.push({
      date: d,
      isCurrentMonth: d.getMonth() === month,
      isToday: isToday(d),
      appointments: getAppointmentsForDay(d)
    })
  }
  return days
})

const dateShortcuts = [
  { label: 'Next Week', days: 7 },
  { label: 'In 2 Weeks', days: 14 },
  { label: 'In 1 Month', days: 28 },
]

const formattedCurrentRange = computed(() => {
  if (currentView.value === 'day') {
    return currentDate.value.toLocaleDateString('en-US', { day: 'numeric', month: 'short', weekday: 'short' }).toUpperCase()
  }
  const end = new Date(visibleDays.value[visibleDays.value.length - 1])
  const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' }
  return `${visibleDays.value[0].toLocaleDateString('en-US', options)} - ${end.toLocaleDateString('en-US', options)}`.toUpperCase()
})

const formatHour = (h: number) => h.toString().padStart(2, '0') + ':00'
const formatDayOfWeek = (d: Date) => d.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase()
const formatMonthShort = (d: Date) => d.toLocaleDateString('en-US', { month: 'short' }).toUpperCase()
const isToday = (d: Date) => {
  const today = new Date()
  return d.getDate() === today.getDate() && d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear()
}

const getLocalYMD = (d: Date) => {
  const offset = d.getTimezoneOffset()
  const local = new Date(d.getTime() - (offset * 60 * 1000))
  return local.toISOString().split('T')[0]
}

const getAppointmentsForDay = (day: Date) => {
  const dateStr = getLocalYMD(day)
  const dayAppointments = props.appointments.filter(a => {
    const aptDateRaw = a.selectedDate || a.appointmentDetails?.date || ''
    const aptDate = aptDateRaw.includes('T') ? aptDateRaw.split('T')[0] : aptDateRaw
    return aptDate === dateStr
  })

  const processed = dayAppointments.map(a => {
     const startTime = a.selectedTime || a.appointmentDetails?.startTime || '09:00'
     const [h, m] = startTime.split(':').map(Number)
     const duration = (a.totalDuration?.hours || 1) * 60 + (a.totalDuration?.minutes || 30)
     const endH = h + Math.floor((m + duration) / 60)
     const endM = (m + duration) % 60
     
     return {
        id: a.id || a._id,
        clientName: (a.clientId?.profile?.firstName && a.clientId?.profile?.lastName) 
          ? `${a.clientId.profile.firstName} ${a.clientId.profile.lastName}` : (a.customerName || a.customer?.fullName || 'Client'),
        serviceName: a.selectedServices?.[0]?.serviceName || a.serviceDetails?.serviceName || 'Service',
        startTime,
        endTime: formatTime(endH, endM),
        startMinutes: h * 60 + m,
        duration,
        color: '#000000',
        status: (a.status || 'pending').toUpperCase(),
        ...a
     }
  })

  processed.sort((a, b) => a.startMinutes - b.startMinutes)
  
  return processed.map((apt, idx) => {
     return {
        ...apt,
        startOffset: (apt.startMinutes / 60) * 96,
        height: (apt.duration / 60) * 96,
        width: 100 - (idx % 2 === 0 ? 0 : 15),
        left: (idx % 2 === 0 ? 0 : 5) 
     }
  })
}

const formatTime = (h: number, m: number) => `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`

const getAppointmentStyle = (apt: any) => ({
  top: apt.startOffset + 'px',
  height: apt.height + 'px',
  backgroundColor: '#ffffff',
  borderColor: '#eeeeee',
  color: '#000000',
  width: `calc(${apt.width}% - 20px)`,
  left: `${apt.left}%`
})

const goToToday = () => {
  currentDate.value = new Date()
  emit('update-date', currentDate.value)
  scrollToCurrentTime()
}

const navigate = (dir: number) => {
  const newDate = new Date(currentDate.value)
  if (currentView.value === 'day') newDate.setDate(newDate.getDate() + dir)
  else if (currentView.value === '3day') newDate.setDate(newDate.getDate() + dir * 3)
  else if (currentView.value === 'week') newDate.setDate(newDate.getDate() + dir * 7)
  else if (currentView.value === 'month') newDate.setMonth(newDate.getMonth() + dir)
  currentDate.value = newDate
}

const setView = (v: string) => {
  currentView.value = v
  isViewSelectorOpen.value = false
  if (v !== 'month') {
    nextTick(scrollToCurrentTime)
  }
}

const toggleDatePicker = () => isDatePickerOpen.value = !isDatePickerOpen.value
const selectDate = (date: Date) => {
  currentDate.value = date
  isDatePickerOpen.value = false
  emit('update-date', date)
}
const useShortcut = (shortcut: any) => {
  const d = new Date()
  d.setDate(d.getDate() + shortcut.days)
  selectDate(d)
}

const scrollToCurrentTime = () => {
  if (mainScroll.value && currentView.value !== 'month') {
    const h = new Date().getHours()
    mainScroll.value.scrollTop = Math.max(0, (h - 2) * 96)
  }
}

let timer: any
onMounted(() => {
  timer = setInterval(() => {
    currentTime.value = new Date()
  }, 60000)
  nextTick(scrollToCurrentTime)
})

onUnmounted(() => clearInterval(timer))

const currentTimeOffsetInGrid = computed(() => {
  const h = currentTime.value.getHours()
  const m = currentTime.value.getMinutes()
  return (h * 60 + m) * (96 / 60)
})

const vClickOutside = {
  mounted(el: any, binding: any) {
    el.clickOutsideEvent = (event: Event) => {
      if (!(el === event.target || el.contains(event.target))) {
        binding.value(event)
      }
    }
    document.addEventListener('click', el.clickOutsideEvent, true)
  },
  unmounted(el: any) {
    document.removeEventListener('click', el.clickOutsideEvent, true)
  },
}
</script>

<script lang="ts">
const DatePickerPanel = {
  props: ['monthOffset', 'currentDate'],
  emits: ['select'],
  template: `
    <div class="flex-1 select-none">
      <div class="flex items-center justify-center mb-6">
        <h4 class="text-sm font-black uppercase tracking-widest text-black">{{ monthName }} {{ year }}</h4>
      </div>
      <div class="grid grid-cols-7 gap-1">
        <div v-for="d in ['M', 'T', 'W', 'T', 'F', 'S', 'S']" :key="d" class="text-sm font-black text-gray-300 text-center py-2 uppercase">{{ d }}</div>
        <button 
          v-for="day in days" :key="day.getTime()"
          @click="$emit('select', day)"
          class="w-10 h-10 flex items-center justify-center rounded-xl text-sm font-bold transition-all hover:bg-gray-50"
          :class="{
            'text-gray-200 pointer-events-none': !isSameMonth(day),
            'text-black': isSameMonth(day) && !isToday(day) && !isSelected(day),
            'bg-black text-white': isToday(day),
            'border-2 border-black text-black': isSelected(day) && !isToday(day)
          }"
        >
          {{ day.getDate() }}
        </button>
      </div>
    </div>
  `,
  setup(props) {
    const targetDate = computed(() => {
      const d = new Date(props.currentDate)
      d.setMonth(d.getMonth() + props.monthOffset)
      return d
    })
    const monthName = computed(() => targetDate.value.toLocaleDateString('en-US', { month: 'long' }))
    const year = computed(() => targetDate.value.getFullYear())
    const days = computed(() => {
      const startOfMo = new Date(targetDate.value.getFullYear(), targetDate.value.getMonth(), 1)
      let day = startOfMo.getDay()
      let diff = startOfMo.getDate() - (day === 0 ? 6 : day - 1)
      const start = new Date(startOfMo)
      start.setDate(diff)
      const result = []
      for (let i = 0; i < 35; i++) {
        const d = new Date(start)
        d.setDate(start.getDate() + i)
        result.push(d)
      }
      return result
    })
    const isSameMonth = (d: Date) => d.getMonth() === targetDate.value.getMonth()
    const isToday = (d: Date) => {
      const today = new Date()
      return d.getDate() === today.getDate() && d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear()
    }
    const isSelected = (d: Date) => d.getDate() === props.currentDate.getDate() && d.getMonth() === props.currentDate.getMonth()
    return { monthName, year, days, isSameMonth, isToday, isSelected }
  }
}
</script>

<style scoped>
.scrollbar-hide::-webkit-scrollbar { display: none; }
.scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
.scrollbar-thin::-webkit-scrollbar { width: 4px; height: 4px; }
.scrollbar-thin::-webkit-scrollbar-thumb { background: #f0f0f0; border-radius: 10px; }
.appointment-card:hover { transform: translateY(-2px); border-color: #000000; }
</style>
