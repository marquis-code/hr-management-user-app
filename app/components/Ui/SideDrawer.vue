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
      <div v-if="isOpen" class="fixed inset-0 z-[150] bg-black/60 backdrop-blur-md">
        <Transition
          enter-active-class="transition duration-700 cubic-bezier(0.16, 1, 0.3, 1)"
          enter-from-class="translate-x-full"
          enter-to-class="translate-x-0"
          leave-active-class="transition duration-500 cubic-bezier(0.7, 0, 0.84, 0)"
          leave-from-class="translate-x-0"
          leave-to-class="translate-x-full"
        >
          <div class="absolute inset-y-0 right-0 w-full lg:w-[600px] bg-white flex flex-col border-l border-gray-400">
            <!-- Header -->
            <div class="h-24 px-8 border-b border-gray-300 flex items-center justify-between bg-white/80 backdrop-blur sticky top-0 z-10">
              <div class="space-y-1">
                <h3 class="text-xl font-black text-black tracking-tight leading-none">{{ title }}</h3>
                <p v-if="subtitle" class="text-sm text-gray-400 font-bold uppercase tracking-widest">{{ subtitle }}</p>
              </div>
              <button 
                @click="close" 
                class="p-3 hover:bg-gray-50 rounded-2xl text-gray-400 hover:text-black transition-all"
              >
                <XIcon class="w-6 h-6" />
              </button>
            </div>

            <!-- Content -->
            <div class="flex-1 overflow-y-auto p-8 lg:p-12">
              <slot />
            </div>

            <!-- Footer -->
            <div v-if="$slots.footer" class="p-8 border-t border-gray-300 bg-white sticky bottom-0">
              <slot name="footer" />
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { XIcon } from 'lucide-vue-next'

defineProps<{
  isOpen: boolean
  title: string
  subtitle?: string
}>()

const emit = defineEmits(['close'])
const close = () => emit('close')
</script>
