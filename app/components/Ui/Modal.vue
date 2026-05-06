<template>
  <Transition 
    enter-active-class="ease-out duration-500"
    enter-from-class="opacity-0 scale-95"
    enter-to-class="opacity-100 scale-100"
    leave-active-class="ease-in duration-300"
    leave-from-class="opacity-100 scale-100"
    leave-to-class="opacity-0 scale-95"
  >
    <div v-if="uiStore.modal.value.show" class="fixed inset-0 z-[200] overflow-y-auto bg-gray-900/40 backdrop-blur-md flex items-center justify-center p-6">
      <div class="bg-white w-full max-w-sm rounded-[3rem] overflow-hidden transform transition-all border border-gray-100 shadow-2xl shadow-gray-900/20">
        <div class="p-10 text-center space-y-8">
          <div 
            class="w-24 h-24 rounded-[2.5rem] mx-auto flex items-center justify-center border transition-colors"
            :class="{
              'bg-primary-light/10 border-primary-light/20 text-primary': uiStore.modal.value.type === 'success',
              'bg-red-50 border-red-100 text-red-600': uiStore.modal.value.type === 'error',
              'bg-amber-50 border-amber-100 text-amber-600': uiStore.modal.value.type === 'warning',
              'bg-blue-50 border-blue-100 text-blue-600': uiStore.modal.value.type === 'info'
            }"
          >
            <CheckCircleIcon v-if="uiStore.modal.value.type === 'success'" class="w-10 h-10" />
            <AlertCircleIcon v-else-if="uiStore.modal.value.type === 'error'" class="w-10 h-10" />
            <AlertTriangleIcon v-else-if="uiStore.modal.value.type === 'warning'" class="w-10 h-10" />
            <InfoIcon v-else class="w-10 h-10" />
          </div>
          
          <div class="space-y-3 px-2">
            <h3 class="text-2xl font-bold text-gray-900 tracking-tight">{{ uiStore.modal.value.title }}</h3>
            <p class="text-sm font-semibold text-gray-400 leading-relaxed max-w-[260px] mx-auto">{{ uiStore.modal.value.message }}</p>
          </div>

          <div class="flex flex-col space-y-3 pt-2">
             <button 
               @click="confirm"
               class="w-full py-5 text-sm font-bold rounded-2xl transition-all active:scale-[0.98]"
               :class="{
                 'bg-primary text-white hover:bg-primary-dark': uiStore.modal.value.type === 'success' || uiStore.modal.value.type === 'info',
                 'bg-red-600 text-white hover:bg-red-700': uiStore.modal.value.type === 'error',
                 'bg-amber-600 text-white hover:bg-amber-700': uiStore.modal.value.type === 'warning'
               }"
             >
               {{ uiStore.modal.value.confirmText }}
             </button>
             <button 
               v-if="uiStore.modal.value.onConfirm"
               @click="uiStore.closeModal()"
               class="w-full py-5 bg-white text-gray-500 border border-gray-100 rounded-2xl text-sm font-bold hover:bg-gray-50 hover:text-gray-900 transition-all"
             >
               {{ uiStore.modal.value.cancelText }}
             </button>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { 
    CheckCircleIcon, 
    AlertCircleIcon, 
    AlertTriangleIcon, 
    InfoIcon 
} from 'lucide-vue-next'

const uiStore = useUiStore()

const confirm = () => {
  if (uiStore.modal.value.onConfirm) {
    uiStore.modal.value.onConfirm()
  }
  uiStore.closeModal()
}
</script>
