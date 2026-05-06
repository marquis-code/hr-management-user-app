<template>
  <form @submit.prevent="handleSubmit" class="space-y-10">
    <!-- Section: Personal Information -->
    <div class="space-y-6">
      <div class="flex items-center space-x-3 text-black">
        <UserIcon class="w-5 h-5" />
        <h4 class="text-sm font-black tracking-tight">Personal Information</h4>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <UiBaseInput 
          v-model="form.firstName" 
          label="First Name" 
          placeholder="e.g. John" 
          required 
        />
        <UiBaseInput 
          v-model="form.lastName" 
          label="Last Name" 
          placeholder="e.g. Doe" 
          required 
        />
      </div>
      <UiBaseInput 
        v-model="form.workEmail" 
        label="Work Email" 
        type="email" 
        placeholder="john.doe@capitalfield.com" 
        required 
      />
    </div>

    <!-- Section: Employment Details -->
    <div class="space-y-6 pt-6 border-t border-gray-300">
      <div class="flex items-center space-x-3 text-black">
        <BriefcaseIcon class="w-5 h-5" />
        <h4 class="text-sm font-black tracking-tight">Employment Details</h4>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <UiBaseSelect 
          label="Department" 
          v-model="form.departmentId" 
          :options="departments.map(d => ({ label: d.name, value: d.id }))"
          placeholder="Select department"
          required 
        />
        <UiBaseSelect 
          label="Job Position" 
          v-model="form.positionId" 
          :options="positions.map(p => ({ label: p.title, value: p.id }))"
          placeholder="Select position"
          required 
        />
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
         <UiBaseInput 
          v-model="form.hireDate" 
          label="Hire Date" 
          type="date" 
          required 
        />
        <UiBaseSelect 
          label="Employment Type" 
          v-model="form.employmentType" 
          :options="[
            { label: 'Full Time', value: 'FULL_TIME' },
            { label: 'Part Time', value: 'PART_TIME' },
            { label: 'Contract', value: 'CONTRACT' },
            { label: 'Intern', value: 'INTERN' }
          ]"
          required 
        />
      </div>
    </div>

    <!-- Form Actions -->
    <div class="pt-10 flex flex-col sm:flex-row gap-3">
      <UiBaseButton 
        type="button" 
        variant="secondary" 
        class="flex-1" 
        @click="$emit('cancel')"
        :disabled="loading"
      >
        Cancel
      </UiBaseButton>
      <UiBaseButton 
        type="submit" 
        class="flex-1" 
        :disabled="loading"
      >
        <Loader2Icon v-if="loading" class="w-4 h-4 animate-spin mr-2" />
        <span>{{ loading ? 'Saving...' : 'Create Employee' }}</span>
      </UiBaseButton>
    </div>
  </form>
</template>

<script setup>
import { UserIcon, BriefcaseIcon, Loader2Icon } from 'lucide-vue-next'
import { useEmployees } from '@/composables/modules/employee/useEmployees'

const props = defineProps({
  loading: Boolean
})

const emit = defineEmits(['submit', 'cancel'])

const { fetchDepartments, fetchPositions } = useEmployees()

const form = ref({
  firstName: '',
  lastName: '',
  workEmail: '',
  departmentId: '',
  positionId: '',
  hireDate: new Date().toISOString().split('T')[0],
  employmentType: 'FULL_TIME'
})

const departments = ref([])
const positions = ref([])

const fetchData = async () => {
  try {
    const [deptData, posData] = await Promise.all([
      fetchDepartments(),
      fetchPositions()
    ])
    departments.value = deptData
    positions.value = posData
  } catch (err) {
    console.error('Failed to fetch form data', err)
  }
}

const handleSubmit = () => {
  emit('submit', { ...form.value })
}

onMounted(() => {
  fetchData()
})
</script>
