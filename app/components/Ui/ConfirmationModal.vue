<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-500 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-300 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div v-if="isOpen" class="fixed inset-0 z-[200] flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-md">
        <Transition
          enter-active-class="transition duration-500 cubic-bezier(0.16, 1, 0.3, 1)"
          enter-from-class="opacity-0 scale-95 translate-y-8"
          enter-to-class="opacity-100 scale-100 translate-y-0"
          leave-active-class="transition duration-300 ease-in"
          leave-from-class="opacity-100 scale-100 translate-y-0"
          leave-to-class="opacity-0 scale-95 translate-y-8"
        >
          <div class="bg-white rounded-[2.5rem] w-full max-w-lg overflow-hidden  border border-gray-100">
            <div class="p-10 space-y-8">
              <div class="w-16 h-16 bg-gray-50 rounded-[1.5rem] flex items-center justify-center border border-gray-100 mx-auto">
                 <component :is="icon || AlertCircleIcon" class="w-8 h-8 text-black" />
              </div>
              
              <div class="text-center space-y-2">
                <h3 class="text-2xl font-black text-black tracking-tight">{{ title }}</h3>
                <p class="text-sm text-gray-500 font-medium leading-relaxed">{{ message }}</p>
              </div>

              <div class="flex flex-col sm:flex-row gap-3 pt-4">
                <button 
                  @click="close" 
                  class="flex-1 px-8 py-4 bg-gray-50 text-gray-500 text-sm font-bold rounded-2xl hover:bg-gray-100 transition-all active:scale-95"
                >
                  {{ cancelText || 'Cancel' }}
                </button>
                <button 
                  @click="confirm" 
                  class="flex-1 px-8 py-4 bg-black text-white text-sm font-bold rounded-2xl hover:bg-gray-800 transition-all active:scale-95 "
                >
                  {{ confirmText || 'Confirm' }}
                </button>
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { AlertCircleIcon } from 'lucide-vue-next'

defineProps<{
  isOpen: boolean
  title: string
  message: string
  confirmText?: string
  cancelText?: string
  icon?: any
}>()

const emit = defineEmits(['close', 'confirm'])

const close = () => emit('close')
const confirm = () => emit('confirm')
</script>
