<template>
  <button
    :class="[
      'inline-flex items-center justify-center transition-all duration-300 transform active:scale-95 focus:outline-none focus:ring-2',
      variantClasses,
      sizeClasses,
      block ? 'w-full' : '',
      ' tracking-tight font-semibold rounded-2xl'
    ]"
    v-bind="$attrs"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (value: string) => ['primary', 'secondary', 'outline', 'ghost', 'black'].includes(value)
  },
  size: {
    type: String,
    default: 'md',
    validator: (value: string) => ['sm', 'md', 'lg'].includes(value)
  },
  block: {
    type: Boolean,
    default: false
  }
})

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'primary':
    case 'black':
      return 'bg-primary text-white hover:bg-primary-dark border border-primary focus:ring-primary-light/20'
    case 'secondary':
      return 'bg-secondary/10 text-primary hover:bg-secondary/20 border border-secondary/20 focus:ring-secondary/10'
    case 'outline':
      return 'border border-gray-200 text-gray-700 bg-white hover:border-primary hover:text-primary focus:ring-gray-50'
    case 'ghost':
      return 'text-gray-400 hover:text-primary hover:bg-primary/5 focus:ring-primary/5'
    default:
      return 'bg-primary text-white'
  }
})

const sizeClasses = computed(() => {
  switch (props.size) {
    case 'sm':
      return 'px-4 py-2 text-sm'
    case 'lg':
      return 'px-10 py-5 text-sm'
    default:
      return 'px-8 py-3.5 text-sm'
  }
})
</script>
