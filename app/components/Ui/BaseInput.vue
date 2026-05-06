<template>
  <div class="flex flex-col w-full font-body">
    <label 
      v-if="label" 
      :for="id" 
      class="text-sm font-semibold text-gray-700 mb-2 px-1"
    >
      {{ label }}
    </label>
    <div class="relative group">
      <div 
        v-if="icon" 
        class="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-gray-400 group-focus-within:text-primary transition-colors duration-300"
      >
        <component :is="icon" class="h-4 w-4" aria-hidden="true" />
      </div>
      <input
        :id="id"
        :type="inputType"
        :value="modelValue"
        @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
        :class="[
          'block w-full bg-white border border-gray-200 rounded-2xl transition-all duration-300 font-semibold text-gray-900 placeholder:text-gray-300 focus:outline-none focus:ring-4 focus:ring-primary-light/10 focus:border-primary',
          icon ? 'pl-12' : 'px-6',
          'py-4 text-sm tracking-tight',
          type === 'password' ? 'pr-12' : ''
        ]"
        v-bind="$attrs"
      />
      <button 
        v-if="type === 'password'" 
        type="button"
        @click="showPassword = !showPassword"
        class="absolute inset-y-0 right-0 pr-5 flex items-center text-gray-300 hover:text-black transition-colors duration-300"
      >
        <EyeIcon v-if="!showPassword" class="h-4 w-4" />
        <EyeOffIcon v-else class="h-4 w-4" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { EyeIcon, EyeOffIcon } from 'lucide-vue-next'

const props = defineProps({
  label: String,
  id: String,
  modelValue: [String, Number],
  type: {
    type: String,
    default: 'text'
  },
  icon: [Object, String]
})

defineEmits(['update:modelValue'])

const showPassword = ref(false)
const inputType = computed(() => {
  if (props.type === 'password') {
    return showPassword.value ? 'text' : 'password'
  }
  return props.type
})
</script>
