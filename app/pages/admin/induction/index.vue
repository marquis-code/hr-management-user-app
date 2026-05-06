<template>
  <div class="space-y-12 font-sans pb-20">
    <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
      <div>
        <h1 class="text-3xl font-bold text-gray-900 tracking-tight">Induction Management</h1>
        <p class="text-base text-gray-500 mt-1 font-medium">Orchestrate automated subsidiary onboarding experiences.</p>
      </div>
      <div class="flex items-center space-x-4">
        <button @click="showCreateModal = true" class="px-8 py-3.5 bg-primary text-white text-sm font-bold rounded-2xl hover:bg-primary-dark transition-all shadow-xl shadow-primary/20 flex items-center space-x-3">
          <PlusIcon class="w-5 h-5" />
          <span>New Induction Program</span>
        </button>
      </div>
    </div>

    <!-- Stats Row -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
      <div v-for="stat in stats" :key="stat.label" class="card p-8 border border-gray-100 rounded-[2.5rem] bg-white shadow-sm hover:shadow-lg transition-all duration-500">
        <p class="text-xs font-bold text-gray-400 uppercase tracking-widest">{{ stat.label }}</p>
        <h2 class="text-3xl font-bold text-gray-900 mt-4 tracking-tight">{{ stat.value }}</h2>
        <div class="mt-6 flex items-center text-sm font-bold" :class="stat.trendColor">
            <component :is="stat.icon" class="w-4 h-4 mr-2" />
            <span>{{ stat.subtext }}</span>
        </div>
      </div>
    </div>

    <!-- Main Content Tabs -->
    <div class="space-y-8">
        <div class="flex items-center space-x-2 p-1.5 bg-gray-100/50 rounded-2xl w-fit">
            <button 
                v-for="tab in ['Programs', 'Recruit Progress']" 
                :key="tab"
                @click="activeTab = tab"
                class="px-8 py-3 rounded-xl text-sm font-bold transition-all"
                :class="activeTab === tab ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-400 hover:text-gray-600'"
            >
                {{ tab }}
            </button>
        </div>

        <div v-if="activeTab === 'Programs'" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            <div v-for="program in programs" :key="program.id" class="card group flex flex-col bg-white border border-gray-100 rounded-[3rem] overflow-hidden shadow-sm hover:shadow-2xl hover:border-primary/20 transition-all duration-500">
                <div class="p-10 space-y-8 flex-1 flex flex-col">
                    <div class="flex items-start justify-between">
                        <div class="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                            <BookIcon class="w-7 h-7" />
                        </div>
                        <span class="px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border" :class="program.status === 'PUBLISHED' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-orange-50 text-orange-600 border-orange-100'">
                            {{ program.status }}
                        </span>
                    </div>
                    <div class="flex-1">
                        <h3 class="text-xl font-bold text-gray-900 tracking-tight leading-tight">{{ program.title }}</h3>
                        <p class="text-sm text-gray-500 mt-3 font-medium line-clamp-2">{{ program.description || 'No description provided' }}</p>
                    </div>
                    <div class="flex items-center justify-between pt-8 border-t border-gray-50">
                        <div class="text-xs font-bold text-gray-400 uppercase tracking-widest">
                            {{ program.sections?.length || 0 }} Sections
                        </div>
                        <button @click="navigateTo(`/admin/induction/${program.id}`)" class="text-sm font-bold text-primary hover:underline underline-offset-4">Manage Syllabus</button>
                    </div>
                </div>
            </div>
            
            <!-- Empty State -->
            <div v-if="!programs.length && !loading" class="col-span-full py-20 flex flex-col items-center justify-center space-y-6 bg-gray-50/50 rounded-[3rem] border-2 border-dashed border-gray-100">
                <div class="w-48 h-48 flex items-center justify-center">
                    <img src="/empty_induction_illustration_1777559314682.png" alt="No Induction Programs" class="w-full h-full object-contain opacity-80" />
                </div>
                <div class="text-center">
                    <p class="text-lg font-bold text-gray-900 tracking-tight">No Induction Programs Established</p>
                    <p class="text-sm text-gray-500 font-medium mt-1">Start by defining a new curriculum for a subsidiary.</p>
                </div>
            </div>
        </div>

        <div v-if="activeTab === 'Recruit Progress'" class="card border border-gray-100 rounded-[3rem] bg-white overflow-hidden shadow-sm">
            <div class="overflow-x-auto">
                <table class="w-full text-left">
                    <thead class="bg-gray-50/50 border-b border-gray-100">
                        <tr>
                            <th class="px-10 py-6 text-xs font-black text-gray-400 uppercase tracking-widest">Recruit Identity</th>
                            <th class="px-10 py-6 text-xs font-black text-gray-400 uppercase tracking-widest">Curriculum</th>
                            <th class="px-10 py-6 text-xs font-black text-gray-400 uppercase tracking-widest">Velocity</th>
                            <th class="px-10 py-6 text-xs font-black text-gray-400 uppercase tracking-widest">Security Score</th>
                            <th class="px-10 py-6 text-xs font-black text-gray-400 uppercase tracking-widest text-right">Mandate Status</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-50">
                        <tr v-for="item in dashboardData" :key="item.id" class="hover:bg-gray-50/30 transition-all group">
                            <td class="px-10 py-8">
                                <div class="flex items-center space-x-4">
                                    <div class="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center font-black text-gray-400">
                                        {{ item.employee?.firstName?.[0] }}
                                    </div>
                                    <div>
                                        <p class="text-sm font-bold text-gray-900 tracking-tight leading-none">{{ item.employee?.firstName }} {{ item.employee?.lastName }}</p>
                                        <p class="text-xs text-gray-400 font-bold uppercase tracking-widest mt-2">{{ item.employee?.jobTitle }}</p>
                                    </div>
                                </div>
                            </td>
                            <td class="px-10 py-8">
                                <p class="text-sm font-bold text-gray-900 tracking-tight">{{ item.program?.title }}</p>
                            </td>
                            <td class="px-10 py-8">
                                <div class="flex items-center space-x-3">
                                    <div class="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden min-w-[80px]">
                                        <div class="h-full bg-primary transition-all duration-500" :style="{ width: item.progressPercentage + '%' }"></div>
                                    </div>
                                    <span class="text-xs font-black text-gray-900">{{ item.progressPercentage }}%</span>
                                </div>
                            </td>
                            <td class="px-10 py-8">
                                <span v-if="item.assessmentScore" class="text-sm font-black" :class="item.assessmentScore >= 70 ? 'text-green-600' : 'text-red-600'">
                                    {{ item.assessmentScore }}%
                                </span>
                                <span v-else class="text-xs font-bold text-gray-300">NO ATTEMPT</span>
                            </td>
                            <td class="px-10 py-8 text-right">
                                <span class="px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest" :class="item.status === 'COMPLETED' ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'">
                                    {{ item.status?.replace('_', ' ') }}
                                </span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>

    <!-- Create Program Modal -->
    <Transition name="fade">
        <div v-if="showCreateModal" class="fixed inset-0 bg-gray-900/60 backdrop-blur-xl z-[200] flex items-center justify-center p-6">
            <div class="bg-white border border-gray-100 rounded-[3rem] max-w-lg w-full p-12 space-y-10 shadow-2xl relative">
                <div>
                    <h3 class="text-2xl font-bold text-gray-900 tracking-tight">Establish Curriculum</h3>
                    <p class="text-base text-gray-500 font-medium mt-1">Define the baseline onboarding for new hires.</p>
                </div>

                <div class="space-y-6">
                    <div class="space-y-2">
                        <label class="text-xs font-black text-gray-400 uppercase tracking-widest">Program Title</label>
                        <input v-model="newProgram.title" type="text" class="block w-full bg-gray-50/50 border border-transparent focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 rounded-2xl py-4 px-6 text-sm font-bold text-gray-900 outline-none transition-all" placeholder="e.g. Energy Division Induction" />
                    </div>
                    <div class="space-y-2">
                        <label class="text-xs font-black text-gray-400 uppercase tracking-widest">Strategic Description</label>
                        <textarea v-model="newProgram.description" class="block w-full bg-gray-50/50 border border-transparent focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 rounded-2xl py-4 px-6 text-sm font-bold text-gray-900 outline-none transition-all h-32 resize-none" placeholder="The core purpose of this induction..."></textarea>
                    </div>
                    <div class="space-y-2">
                        <label class="text-xs font-black text-gray-400 uppercase tracking-widest">Subsidiary Scope</label>
                        <select v-model="newProgram.subsidiaryId" class="block w-full bg-gray-50/50 border border-transparent focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 rounded-2xl py-4 px-6 text-sm font-bold text-gray-900 outline-none transition-all">
                            <option value="">Global (All Subsidiaries)</option>
                            <option v-for="s in subsidiaries" :key="s.id" :value="s.id">{{ s.name }}</option>
                        </select>
                    </div>
                </div>

                <div class="flex items-center space-x-4 pt-6">
                    <button @click="showCreateModal = false" class="flex-1 px-8 py-4 bg-gray-50 text-sm font-bold text-gray-500 rounded-2xl hover:bg-gray-100 transition-all">Discard</button>
                    <button @click="handleCreate" :disabled="loading || !newProgram.title" class="flex-1 px-8 py-4 bg-primary text-white text-sm font-bold rounded-2xl hover:bg-primary-dark transition-all shadow-xl shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed">
                        {{ loading ? 'Establishing...' : 'Create Program' }}
                    </button>
                </div>
            </div>
        </div>
    </Transition>
  </div>
</template>

<script setup>
import { 
    PlusIcon, 
    BookIcon, 
    UsersIcon, 
    TrendingUpIcon, 
    CheckCircleIcon,
    ArrowUpRightIcon,
    FolderOpenIcon,
    ActivityIcon
} from 'lucide-vue-next'
import { useInduction } from '@/composables/modules/induction/useInduction'
import { useEmployees } from '@/composables/modules/employee/useEmployees'

const { 
    loading, 
    programs, 
    dashboardData, 
    fetchPrograms, 
    fetchDashboard, 
    createProgram 
} = useInduction()

const { fetchSubsidiaries } = useEmployees()
const subsidiaries = ref([])

const activeTab = ref('Programs')
const showCreateModal = ref(false)
const newProgram = ref({
    title: '',
    description: '',
    subsidiaryId: ''
})

const stats = computed(() => [
    { label: 'Active Curriculums', value: programs.value.length, subtext: '+12% this quarter', trendColor: 'text-green-600', icon: TrendingUpIcon },
    { label: 'Total Recruits', value: dashboardData.value.length, subtext: 'System-wide', trendColor: 'text-gray-400', icon: UsersIcon },
    { label: 'Onboarded Rate', value: '78%', subtext: 'Avg. completion', trendColor: 'text-primary', icon: ActivityIcon },
    { label: 'Audit Compliance', value: '100%', subtext: 'Verified records', trendColor: 'text-green-600', icon: CheckCircleIcon },
])

onMounted(async () => {
    await fetchPrograms()
    await fetchDashboard()
    const subRes = await fetchSubsidiaries()
    subsidiaries.value = subRes?.data || []
})

const handleCreate = async () => {
    await createProgram(newProgram.value)
    showCreateModal.value = false
    newProgram.value = { title: '', description: '', subsidiaryId: '' }
}

definePageMeta({
    layout: 'default'
})
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: all 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
  transform: scale(0.95);
}
</style>
