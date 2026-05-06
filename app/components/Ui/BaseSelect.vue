<template>
  <div class="flex flex-col w-full font-body" v-click-outside="() => isOpen = false">
    <label 
      v-if="label" 
      class="text-sm uppercase tracking-[0.2em] font-black text-gray-400 mb-2 px-1"
    >
      {{ label }}
    </label>
    <div class="relative group">
      <div 
        @click="isOpen = !isOpen"
        :class="[
          'w-full bg-white border border-gray-300 rounded-2xl px-6 py-4 text-sm font-bold flex items-center justify-between cursor-pointer transition-all duration-300 hover:border-black',
          isOpen ? 'border-black ring-0' : '',
          modelValue ? 'text-black' : 'text-gray-300'
        ]"
      >
        <span class="truncate">{{ selectedLabel || placeholder }}</span>
        <ChevronDownIcon 
          class="w-4 h-4 transition-transform duration-300" 
          :class="{ 'rotate-180': isOpen }"
        />
      </div>

      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 translate-y-1"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 translate-y-1"
      >
        <div 
          v-if="isOpen" 
          class="absolute z-[100] w-full mt-2 bg-white border border-gray-300 rounded-2xl overflow-hidden py-2"
        >
          <div v-if="options.length === 0" class="px-6 py-4 text-sm font-black text-gray-400 uppercase tracking-widest text-center">
            No options available
          </div>
          <div 
            v-for="option in options" 
            :key="option.value"
            @click="selectOption(option)"
            class="px-6 py-3 hover:bg-black hover:text-white cursor-pointer transition-colors text-sm font-bold"
            :class="{ 'bg-gray-50': modelValue === option.value }"
          >
            {{ option.label }}
          </div>
        </div>
      </Transition>
    </div>
  </div>
</template>

<script setup>
import { ChevronDownIcon } from 'lucide-vue-next'

const props = defineProps({
  label: String,
  modelValue: [String, Number],
  options: {
    type: Array,
    default: () => []
  },
  placeholder: {
    type: String,
    default: 'Select an option'
  }
})

const emit = defineEmits(['update:modelValue'])

const isOpen = ref(false)

const selectedLabel = computed(() => {
  const option = props.options.find(o => o.value === props.modelValue)
  return option ? option.label : null
})

const selectOption = (option) => {
  emit('update:modelValue', option.value)
  isOpen.value = false
}
</script>
