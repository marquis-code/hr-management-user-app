<template>
  <div class="space-y-10 min-h-[calc(100vh-140px)] flex flex-col font-sans">
    <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
      <div>
        <h1 class="text-3xl font-bold text-gray-900 tracking-tight">Recruitment Pipeline</h1>
        <p class="text-base text-gray-500 mt-1 font-medium">Manage and track your talent acquisition process</p>
      </div>
      <div class="flex items-center space-x-4">
        <div class="flex -space-x-2 mr-2">
          <div v-for="i in 4" :key="i" class="w-10 h-10 rounded-full border-2 border-white bg-primary-light/20 flex items-center justify-center text-sm font-bold text-primary overflow-hidden">
            <img :src="`https://i.pravatar.cc/100?u=${i+10}`" class="w-full h-full object-cover" />
          </div>
        </div>
        <UiBaseButton @click="showCandidateModal = true" size="lg" class="shadow-none">
          <PlusIcon class="w-5 h-5 mr-2" />
          <span>Add Candidate</span>
        </UiBaseButton>
      </div>
    </div>

    <!-- Kanban Board -->
    <div v-if="loading && !pipeline.length" class="flex-1 flex flex-col items-center justify-center space-y-4">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      <p class="text-gray-400 font-medium">Loading pipeline...</p>
    </div>

    <div v-else class="flex-1 overflow-x-auto flex space-x-6 pb-8 custom-scrollbar">
      <div v-for="column in pipeline" :key="column.id" class="w-[340px] flex-shrink-0 flex flex-col bg-gray-50/50 rounded-[2.5rem] p-6 border border-gray-100 shadow-sm">
        <div class="flex items-center justify-between mb-8 px-2">
          <div class="flex items-center space-x-3">
            <div class="w-2.5 h-2.5 rounded-full bg-primary"></div>
            <h3 class="text-sm font-bold text-gray-900 tracking-tight">{{ column.name }}</h3>
          </div>
          <span class="text-sm font-bold text-primary bg-primary-light/5 px-3 py-1 rounded-full border border-primary-light/20">
            {{ column.applicants?.length || 0 }}
          </span>
        </div>

        <draggable
          v-model="column.applicants"
          group="applicants"
          @change="onMove($event, column.id)"
          item-key="id"
          class="flex-1 space-y-5 overflow-y-auto pr-1"
          ghost-class="opacity-50"
          drag-class="rotate-1"
        >
          <template #item="{ element: applicant }">
            <div class="p-6 border border-gray-100 rounded-[2rem] bg-white hover:border-primary/30 transition-all cursor-grab active:cursor-grabbing group relative overflow-hidden">
              <div class="absolute top-0 left-0 w-1 h-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div class="flex items-start justify-between">
                <div class="space-y-2">
                  <p class="text-base font-bold text-gray-900 tracking-tight">{{ applicant.name }}</p>
                  <p class="text-sm font-semibold text-gray-400 tracking-wide">{{ applicant.jobTitle }}</p>
                </div>
                <button class="text-gray-300 hover:text-primary transition-colors p-1">
                  <MoreHorizontalIcon class="w-5 h-5" />
                </button>
              </div>
              
              <div class="mt-8 flex items-center justify-between">
                <div class="flex items-center space-x-2 text-sm text-gray-400 font-bold tracking-tight">
                  <ClockIcon class="w-3.5 h-3.5 opacity-60" />
                  <span>{{ applicant.timeInStage }}</span>
                </div>
                <div class="w-8 h-8 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-sm font-bold text-primary">
                  {{ applicant.initials }}
                </div>
              </div>
            </div>
          </template>
        </draggable>
        
        <button 
          @click="openAddInStage(column.id)"
          class="mt-6 w-full py-4 border-2 border-dashed border-gray-200 rounded-[1.5rem] text-sm font-bold text-gray-400 hover:border-primary/40 hover:text-primary hover:bg-primary-light/5 transition-all group"
        >
          <span class="group-hover:scale-105 transition-transform inline-block">+ Add Candidate</span>
        </button>
      </div>
    </div>

    <!-- Add Candidate Modal -->
    <UiSideDrawer
      :is-open="showCandidateModal"
      title="Add Candidate"
      subtitle="Register a new applicant to the pipeline"
      @close="showCandidateModal = false"
    >
      <div class="space-y-10">
        <div class="grid grid-cols-2 gap-8">
          <UiBaseInput 
            label="First Name" 
            placeholder="e.g. John" 
            v-model="form.firstName"
            required
          />
          <UiBaseInput 
            label="Last Name" 
            placeholder="e.g. Doe" 
            v-model="form.lastName"
            required
          />
        </div>

        <UiBaseInput 
          label="Email Address" 
          placeholder="john.doe@example.com" 
          type="email"
          v-model="form.email"
          required
        />

        <UiBaseInput 
          label="Phone Number" 
          placeholder="+234 ..." 
          type="tel"
          v-model="form.phone"
        />

        <div class="space-y-3">
          <label class="text-sm font-semibold text-gray-700 px-1">Target Job Posting</label>
          <select v-model="form.jobPostingId" class="block w-full bg-white border border-gray-200 rounded-2xl py-4 px-6 text-sm font-semibold text-gray-900 focus:outline-none focus:ring-4 focus:ring-primary-light/10 focus:border-primary transition-all">
            <option value="" disabled>Select a job...</option>
            <option v-for="job in jobs" :key="job.id" :value="job.id">{{ job.title }}</option>
          </select>
        </div>
      </div>

      <template #footer>
        <div class="flex items-center space-x-4">
          <UiBaseButton @click="showCandidateModal = false" variant="secondary" block size="lg">Cancel</UiBaseButton>
          <UiBaseButton @click="handleRegister" :disabled="loading" block size="lg">
            {{ loading ? 'Registering...' : 'Register Candidate' }}
          </UiBaseButton>
        </div>
      </template>
    </UiSideDrawer>
  </div>
</template>

<script setup>
import { PlusIcon, MoreHorizontalIcon, ClockIcon } from 'lucide-vue-next'
import draggable from 'vuedraggable'
import { useRecruitment } from '@/composables/modules/recruitment/useRecruitment'

const { pipeline, loading, fetchPipeline, updateStage, addCandidate, fetchJobs } = useRecruitment()

const showCandidateModal = ref(false)
const jobs = ref([])
const form = ref({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  jobPostingId: '',
  stage: 'APPLIED'
})

onMounted(async () => {
  await fetchPipeline()
  jobs.value = await fetchJobs()
})

const onMove = async (evt, stageId) => {
  if (evt.added) {
    const applicant = evt.added.element
    await updateStage(applicant.id, stageId)
  }
}

const openAddInStage = (stageId) => {
  form.value.stage = stageId
  showCandidateModal.value = true
}

const handleRegister = async () => {
  if (!form.value.email || !form.value.firstName) return
  await addCandidate(form.value)
  showCandidateModal.value = false
  form.value = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    jobPostingId: '',
    stage: 'APPLIED'
  }
}
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  height: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #f1f1f1;
  border-radius: 10px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: #e5e5e5;
}
</style>
