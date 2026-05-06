<template>
  <div class="max-w-4xl mx-auto space-y-8">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold">Add New Employee</h1>
        <p class="text-sm text-neutral-500 mt-1">Register a new staff member to the organization</p>
      </div>
      <div class="flex items-center space-x-2">
        <div v-for="s in 4" :key="s" class="w-2 h-2 rounded-full transition-colors" :class="step >= s ? 'bg-black' : 'bg-neutral-200'"></div>
      </div>
    </div>

    <div class="card p-8">
      <!-- Step 1: Personal -->
      <div v-if="step === 1" class="space-y-8">
        <h3 class="text-sm font-bold uppercase tracking-widest text-neutral-900 border-b border-neutral-50 pb-2">Personal Information</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="space-y-2">
            <label class="text-sm font-bold uppercase tracking-wider text-neutral-500">First Name</label>
            <input type="text" v-model="form.firstName" class="input-field" placeholder="e.g. John" required />
          </div>
          <div class="space-y-2">
            <label class="text-sm font-bold uppercase tracking-wider text-neutral-500">Last Name</label>
            <input type="text" v-model="form.lastName" class="input-field" placeholder="e.g. Doe" required />
          </div>
          <div class="space-y-2">
            <label class="text-sm font-bold uppercase tracking-wider text-neutral-500">Personal Email</label>
            <input type="email" v-model="form.personalEmail" class="input-field" placeholder="j.doe@example.com" required />
          </div>
          <div class="space-y-2">
            <label class="text-sm font-bold uppercase tracking-wider text-neutral-500">Phone Number</label>
            <input type="text" v-model="form.phone" class="input-field" placeholder="+234..." required />
          </div>
        </div>
      </div>

      <!-- Step 2: Employment -->
      <div v-if="step === 2" class="space-y-8">
        <h3 class="text-sm font-bold uppercase tracking-widest text-neutral-900 border-b border-neutral-50 pb-2">Employment Details</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="space-y-2">
            <label class="text-sm font-bold uppercase tracking-wider text-neutral-500">Job Title</label>
            <input type="text" v-model="form.jobTitle" class="input-field" placeholder="e.g. Software Engineer" required />
          </div>
          <div class="space-y-2">
            <label class="text-sm font-bold uppercase tracking-wider text-neutral-500">Department</label>
            <select v-model="form.departmentId" class="input-field">
              <option value="">Select Department</option>
              <option value="dept-1">Engineering</option>
              <option value="dept-2">Human Resources</option>
            </select>
          </div>
          <div class="space-y-2">
            <label class="text-sm font-bold uppercase tracking-wider text-neutral-500">Work Location</label>
             <select v-model="form.workLocation" class="input-field">
              <option value="ONSITE">On-site</option>
              <option value="REMOTE">Remote</option>
              <option value="HYBRID">Hybrid</option>
            </select>
          </div>
           <div class="space-y-2">
            <label class="text-sm font-bold uppercase tracking-wider text-neutral-500">Hire Date</label>
            <input type="date" v-model="form.hireDate" class="input-field" required />
          </div>
        </div>
      </div>

      <!-- Step 3: Financials stubs -->
      <div v-if="step === 3" class="space-y-6">
         <h3 class="text-sm font-bold uppercase tracking-widest text-neutral-900 border-b border-neutral-50 pb-2">Financial Records</h3>
         <p class="text-sm text-neutral-500 italic">Financial setup UI goes here (Salary, Bank, etc.)</p>
      </div>

      <!-- Actions -->
      <div class="flex items-center justify-between mt-12 pt-8 border-t border-neutral-50">
        <button 
          @click="step--" 
          class="btn-secondary" 
          v-if="step > 1"
        >
          Previous
        </button>
        <div v-else></div>
        
        <button 
          v-if="step < 4"
          @click="step++" 
          class="btn-primary space-x-2"
        >
          <span>Continue</span>
          <ChevronRightIcon class="w-4 h-4" />
        </button>
        
        <button 
          v-else
          @click="submit" 
          class="btn-primary"
          :disabled="loading"
        >
          <span v-if="!loading">Create Employee</span>
          <Loader2Icon v-else class="w-4 h-4 animate-spin" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ChevronRightIcon, Loader2Icon } from 'lucide-vue-next'
import { useCreateEmployee } from '@/composables/modules/employee/useCreateEmployee'
const { createEmployee, loading } = useCreateEmployee()
const step = ref(1)

const form = ref({
  firstName: '',
  lastName: '',
  personalEmail: '',
  phone: '',
  jobTitle: '',
  departmentId: '',
  workLocation: 'ONSITE',
  hireDate: new Date().toISOString().split('T')[0],
  // ... other fields
})

const submit = async () => {
  const res = await createEmployee(form.value)
  if (res.success) {
    navigateTo('/employees')
  }
}
</script>
