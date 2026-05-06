<template>
  <div class="fixed top-8 right-8 z-[200] flex flex-col space-y-4 pointer-events-none min-w-[320px]">
    <TransitionGroup 
      enter-active-class="transform ease-out duration-500 transition"
      enter-from-class="translate-x-12 opacity-0"
      enter-to-class="translate-x-0 opacity-100"
      leave-active-class="transition ease-in duration-300"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0 translate-x-4"
    >
      <div 
        v-for="toast in uiStore.toasts.value" 
        :key="toast.id"
        class="pointer-events-auto w-full bg-white border border-gray-100 rounded-[2rem] p-5 shadow-2xl shadow-gray-200/50 flex items-start space-x-5 group"
      >
        <div 
          class="flex-shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center transition-colors"
          :class="{
            'bg-primary-light/10 text-primary': toast.type === 'success',
            'bg-red-50 text-red-600': toast.type === 'error',
            'bg-amber-50 text-amber-600': toast.type === 'warning',
            'bg-blue-50 text-blue-600': toast.type === 'info'
          }"
        >
          <CheckCircleIcon v-if="toast.type === 'success'" class="w-6 h-6" />
          <AlertCircleIcon v-else-if="toast.type === 'error'" class="w-6 h-6" />
          <AlertTriangleIcon v-else-if="toast.type === 'warning'" class="w-6 h-6" />
          <InfoIcon v-else class="w-6 h-6" />
        </div>
        
        <div class="flex-1 pt-1">
          <p class="text-sm font-bold text-gray-900 tracking-tight" v-if="toast.title || toast.type">
            {{ toast.title || (toast.type.charAt(0).toUpperCase() + toast.type.slice(1)) }}
          </p>
          <p class="text-sm font-semibold text-gray-400 mt-1 leading-relaxed">{{ toast.message }}</p>
        </div>

        <button 
          @click="uiStore.removeToast(toast.id)" 
          class="flex-shrink-0 text-gray-300 hover:text-gray-900 transition-colors p-1"
        >
          <XIcon class="w-4 h-4" />
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>

<script setup>
import { 
    CheckCircleIcon, 
    AlertCircleIcon, 
    AlertTriangleIcon, 
    InfoIcon, 
    XIcon 
} from 'lucide-vue-next'

const uiStore = useUiStore()
</script>
