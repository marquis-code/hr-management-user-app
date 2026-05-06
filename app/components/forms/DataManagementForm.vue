<template>
  <form @submit.prevent="handleSubmit" class="space-y-8">
    <div v-if="type === 'departments'" class="space-y-6">
      <UiBaseInput v-model="form.name" label="Department Name" placeholder="e.g. Engineering" required />
      <UiBaseInput v-model="form.code" label="Department Code" placeholder="e.g. ENG" required />
    </div>

    <div v-if="type === 'positions'" class="space-y-6">
      <UiBaseInput v-model="form.title" label="Position Title" placeholder="e.g. Senior Developer" required />
      <UiBaseSelect 
        label="Department" 
        v-model="form.departmentId" 
        :options="departmentOptions" 
        placeholder="Select department"
        required 
      />
    </div>

    <div v-if="type === 'salary-grades'" class="space-y-6">
      <UiBaseInput v-model="form.name" label="Grade Name" placeholder="e.g. Level 1" required />
      <UiBaseInput v-model="form.basicSalary" label="Basic Salary" type="number" placeholder="0.00" required />
    </div>

    <div class="pt-6 flex flex-col sm:flex-row gap-3">
      <UiBaseButton type="button" variant="secondary" class="flex-1" @click="$emit('cancel')">
        Cancel
      </UiBaseButton>
      <UiBaseButton type="submit" class="flex-1" :disabled="loading">
        <Loader2Icon v-if="loading" class="w-4 h-4 animate-spin mr-2" />
        <span>{{ loading ? 'Creating...' : 'Create ' + type.slice(0, -1) }}</span>
      </UiBaseButton>
    </div>
  </form>
</template>

<script setup>
import { Loader2Icon } from 'lucide-vue-next'

const props = defineProps({
  type: {
    type: String,
    required: true
  },
  loading: Boolean,
  departmentOptions: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['submit', 'cancel'])

const form = ref({
  name: '',
  code: '',
  title: '',
  departmentId: '',
  basicSalary: ''
})

const handleSubmit = () => {
  emit('submit', { ...form.value })
}
</script>
