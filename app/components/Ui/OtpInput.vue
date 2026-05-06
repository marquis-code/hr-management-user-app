<template>
  <div class="flex justify-between gap-2 sm:gap-4">
    <input
      v-for="(digit, index) in digits"
      :key="index"
      :id="'otp-' + index"
      v-model="digits[index]"
      type="text"
      maxlength="1"
      class="w-12 h-14 sm:w-16 sm:h-20 text-center text-2xl font-bold bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all text-gray-900"
      @input="handleInput($event, index)"
      @keydown.delete="handleDelete($event, index)"
      @paste="handlePaste"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  length: {
    type: Number,
    default: 6
  }
})

const emit = defineEmits(['update:modelValue', 'complete'])

const digits = ref(new Array(props.length).fill(''))

watch(digits, (newDigits) => {
  const otp = newDigits.join('')
  emit('update:modelValue', otp)
  if (otp.length === props.length) {
    emit('complete', otp)
  }
}, { deep: true })

const handleInput = (event: Event, index: number) => {
  const input = event.target as HTMLInputElement
  const value = input.value

  if (value && index < props.length - 1) {
    const nextInput = document.getElementById('otp-' + (index + 1))
    nextInput?.focus()
  }
}

const handleDelete = (event: KeyboardEvent, index: number) => {
  if (!digits.value[index] && index > 0) {
    const prevInput = document.getElementById('otp-' + (index - 1))
    prevInput?.focus()
  }
}

const handlePaste = (event: ClipboardEvent) => {
  const pasteData = event.clipboardData?.getData('text').slice(0, props.length)
  if (pasteData) {
    pasteData.split('').forEach((char, i) => {
      if (i < props.length) digits.value[i] = char
    })
    const lastIdx = Math.min(pasteData.length, props.length) - 1
    document.getElementById('otp-' + lastIdx)?.focus()
  }
}
</script>
