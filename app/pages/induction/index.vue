<template>
  <div class="font-sans min-h-screen bg-gray-50/50">
    <div v-if="loading" class="flex items-center justify-center h-screen">
        <div class="flex flex-col items-center space-y-4">
            <div class="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <p class="text-sm font-black text-gray-400 uppercase tracking-widest">Accessing Learning Vault...</p>
        </div>
    </div>

    <div v-else-if="!myInduction" class="flex flex-col items-center justify-center min-h-[80vh] p-10">
        <div class="w-24 h-24 bg-white rounded-[2.5rem] shadow-sm flex items-center justify-center text-gray-200 mb-8 border border-gray-100">
            <ShieldCheckIcon class="w-12 h-12" />
        </div>
        <div class="text-center space-y-3">
            <h1 class="text-3xl font-bold text-gray-900 tracking-tight">Onboarding Complete</h1>
            <p class="text-base text-gray-500 font-medium max-w-sm mx-auto">You have no pending induction mandates. Welcome to the team!</p>
        </div>
        <button @click="navigateTo('/dashboard')" class="mt-10 px-10 py-4 bg-gray-900 text-white text-sm font-bold rounded-2xl hover:bg-black transition-all">Go to Dashboard</button>
    </div>

    <div v-else class="flex flex-col lg:flex-row min-h-screen">
        <!-- Content Area -->
        <div class="flex-1 flex flex-col bg-gray-900 relative">
            <!-- Top Nav -->
            <div class="h-20 px-8 flex items-center justify-between bg-black/40 backdrop-blur-xl border-b border-white/5 absolute top-0 w-full z-20">
                <div class="flex items-center space-x-6">
                    <button @click="navigateTo('/dashboard')" class="p-2 text-white hover:bg-white/10 rounded-xl transition-all">
                        <ChevronLeftIcon class="w-6 h-6" />
                    </button>
                    <div>
                        <h2 class="text-white font-bold text-base tracking-tight leading-none">{{ activeLesson?.title || 'Assessment Stage' }}</h2>
                        <p class="text-[10px] font-black text-gray-500 uppercase tracking-widest mt-2">{{ myInduction.program?.title }}</p>
                    </div>
                </div>
                <div class="flex items-center space-x-4">
                    <span class="px-4 py-1.5 bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest rounded-lg">
                        {{ myInduction.progressPercentage }}% Complete
                    </span>
                </div>
            </div>

            <!-- Main Stage -->
            <div class="flex-1 flex items-center justify-center p-8 lg:p-20 pt-32 pb-32">
                <Transition name="fade" mode="out-in">
                    <!-- Video Player -->
                    <div v-if="!showAssessment" key="video" class="w-full h-full max-w-5xl bg-black rounded-[3rem] shadow-2xl flex items-center justify-center border border-white/5 relative overflow-hidden group">
                        <video 
                            v-if="activeLesson?.videoUrl" 
                            :src="activeLesson.videoUrl" 
                            controls 
                            class="w-full h-full rounded-[3rem]"
                            @ended="handleLessonEnd"
                        ></video>
                        <div v-else class="text-center space-y-6">
                            <MonitorPlayIcon class="w-20 h-20 text-gray-800 mx-auto animate-pulse" />
                            <p class="text-sm font-black text-gray-600 uppercase tracking-widest">Select a lesson to begin stream</p>
                        </div>
                    </div>

                    <!-- Assessment UI -->
                    <div v-else key="assessment" class="w-full h-full max-w-4xl bg-white rounded-[4rem] shadow-2xl flex flex-col overflow-hidden">
                        <div class="p-12 bg-gray-50/50 border-b border-gray-100">
                            <h3 class="text-3xl font-bold text-gray-900 tracking-tight">Knowledge Verification</h3>
                            <p class="text-base text-gray-500 font-medium mt-1">Assessment for {{ activeModule?.title }}</p>
                        </div>
                        <div class="flex-1 overflow-y-auto p-12 space-y-12 custom-scrollbar">
                            <div v-for="(q, idx) in activeModule.questions" :key="q.id" class="space-y-6">
                                <p class="text-lg font-bold text-gray-900 leading-tight">{{ idx + 1 }}. {{ q.question }}</p>
                                <div class="grid grid-cols-1 gap-4">
                                    <button 
                                        v-for="(opt, oIdx) in q.options" 
                                        :key="oIdx"
                                        @click="answers[idx] = oIdx"
                                        class="p-6 text-left border-2 rounded-[1.5rem] transition-all text-sm font-bold flex items-center justify-between group"
                                        :class="answers[idx] === oIdx ? 'border-primary bg-primary/5 text-primary shadow-lg shadow-primary/5' : 'border-gray-50 hover:border-primary/20 text-gray-600'"
                                    >
                                        <span>{{ opt }}</span>
                                        <div class="w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all" :class="answers[idx] === oIdx ? 'bg-primary border-primary' : 'border-gray-200 group-hover:border-primary/30'">
                                            <CheckIcon v-if="answers[idx] === oIdx" class="w-3 h-3 text-white" />
                                        </div>
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div class="p-10 border-t border-gray-100 flex items-center justify-between">
                            <button @click="showAssessment = false" class="px-8 py-4 text-gray-400 hover:text-gray-900 font-bold transition-all">Review Lessons</button>
                            <button 
                                @click="handleAssessmentSubmit" 
                                :disabled="!isAssessmentComplete"
                                class="px-12 py-4 bg-primary text-white text-sm font-bold rounded-2xl hover:bg-primary-dark transition-all shadow-xl shadow-primary/20 disabled:opacity-50"
                            >
                                Submit Answers
                            </button>
                        </div>
                    </div>
                </Transition>
            </div>
        </div>

        <!-- Sidebar Navigation -->
        <aside class="w-full lg:w-[450px] bg-white border-l border-gray-100 h-screen flex flex-col relative z-30">
            <div class="p-10 border-b border-gray-50">
                <h3 class="text-sm font-black text-gray-400 uppercase tracking-widest">Strategic Induction</h3>
                <div class="mt-8 flex items-center justify-between">
                    <div>
                        <p class="text-2xl font-bold text-gray-900 tracking-tight">{{ myInduction.progressPercentage }}%</p>
                        <p class="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Mandate Progress</p>
                    </div>
                    <div class="w-16 h-16 rounded-2xl bg-primary/5 border border-primary/10 flex items-center justify-center text-primary">
                        <TrophyIcon class="w-8 h-8" />
                    </div>
                </div>
            </div>

            <div class="flex-1 overflow-y-auto divide-y divide-gray-50 custom-scrollbar">
                <div v-for="section in myInduction.program?.sections" :key="section.id" class="space-y-0">
                    <div 
                        class="p-8 bg-gray-50/30 flex items-center justify-between group cursor-pointer"
                        @click="toggleModule(section.id)"
                    >
                        <div class="flex items-center space-x-4">
                            <div class="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black transition-all" :class="isModuleComplete(section.id) ? 'bg-green-100 text-green-600' : 'bg-white border border-gray-100 text-gray-400'">
                                <CheckIcon v-if="isModuleComplete(section.id)" class="w-4 h-4" />
                                <span v-else>{{ myInduction.program.sections.indexOf(section) + 1 }}</span>
                            </div>
                            <h4 class="text-sm font-bold text-gray-900 tracking-tight">{{ section.title }}</h4>
                        </div>
                        <ChevronDownIcon class="w-4 h-4 text-gray-300 transition-transform" :class="{ 'rotate-180': expandedModules.includes(section.id) }" />
                    </div>

                    <div v-if="expandedModules.includes(section.id)" class="bg-white">
                        <div 
                            v-for="lesson in section.lessons" 
                            :key="lesson.id"
                            @click="selectLesson(lesson, section)"
                            class="p-6 pl-20 hover:bg-gray-50 cursor-pointer flex items-center justify-between group transition-all"
                            :class="{ 'bg-primary-light/5': activeLesson?.id === lesson.id }"
                        >
                            <div class="flex items-center space-x-4">
                                <div class="w-2 h-2 rounded-full" :class="isWatched(lesson.id) ? 'bg-green-500' : 'bg-gray-200 group-hover:bg-primary/40'"></div>
                                <span class="text-sm font-bold transition-colors" :class="activeLesson?.id === lesson.id ? 'text-primary' : 'text-gray-600 group-hover:text-gray-900'">{{ lesson.title }}</span>
                            </div>
                            <PlayIcon v-if="activeLesson?.id === lesson.id" class="w-4 h-4 text-primary animate-pulse" />
                        </div>

                        <!-- Assessment Action -->
                        <div 
                            v-if="section.questions?.length"
                            @click="selectAssessment(section)"
                            class="p-6 pl-20 hover:bg-gray-50 cursor-pointer flex items-center justify-between group transition-all border-t border-gray-50"
                            :class="{ 'bg-orange-50': showAssessment && activeModule?.id === section.id }"
                        >
                            <div class="flex items-center space-x-4">
                                <HelpCircleIcon class="w-4 h-4" :class="isAssessmentPassed(section.id) ? 'text-green-500' : 'text-orange-400'" />
                                <span class="text-sm font-bold" :class="isAssessmentPassed(section.id) ? 'text-green-600' : 'text-orange-600'">Section Assessment</span>
                            </div>
                            <span v-if="isAssessmentPassed(section.id)" class="text-[10px] font-black text-green-600 uppercase tracking-widest">Passed</span>
                            <LockIcon v-else-if="!allLessonsWatched(section.id)" class="w-4 h-4 text-gray-300" />
                        </div>
                    </div>
                </div>
            </div>
        </aside>
    </div>

    <!-- Success Modal -->
    <Transition name="fade">
        <div v-if="showSuccessModal" class="fixed inset-0 bg-gray-900/80 backdrop-blur-2xl z-[400] flex items-center justify-center p-6 text-center">
            <div class="max-w-md w-full space-y-10">
                <div class="w-32 h-32 bg-primary rounded-[3rem] shadow-2xl shadow-primary/40 flex items-center justify-center text-white mx-auto animate-bounce">
                    <TrophyIcon class="w-16 h-16" />
                </div>
                <div class="space-y-4">
                    <h2 class="text-4xl font-bold text-white tracking-tight">Assessment Passed!</h2>
                    <p class="text-lg text-white/60 font-medium">Strategic knowledge verified. You have completed the {{ activeModule?.title }} section.</p>
                </div>
                <button @click="showSuccessModal = false" class="w-full px-10 py-5 bg-white text-gray-900 text-sm font-black rounded-2xl hover:bg-gray-100 transition-all shadow-xl">Continue Journey</button>
            </div>
        </div>
    </Transition>
  </div>
</template>

<script setup>
import { 
    ChevronLeftIcon, 
    ChevronDownIcon, 
    PlayIcon, 
    CheckIcon, 
    TrophyIcon, 
    ShieldCheckIcon,
    MonitorPlayIcon,
    HelpCircleIcon,
    LockIcon
} from 'lucide-vue-next'
import { useEmployeeInduction } from '@/composables/modules/induction/useEmployeeInduction'

const { loading, myInduction, fetchMyInduction, markAsWatched, submitAssessment } = useEmployeeInduction()

const activeLesson = ref(null)
const activeModule = ref(null)
const showAssessment = ref(false)
const showSuccessModal = ref(false)
const expandedModules = ref([])
const answers = ref([])

onMounted(async () => {
    await fetchMyInduction()
    if (myInduction.value?.program?.sections?.length) {
        expandedModules.value = [myInduction.value.program.sections[0].id]
    }
})

const toggleModule = (id) => {
    if (expandedModules.value.includes(id)) {
        expandedModules.value = expandedModules.value.filter(m => m !== id)
    } else {
        expandedModules.value.push(id)
    }
}

const selectLesson = (lesson, section) => {
    activeLesson.value = lesson
    activeModule.value = section
    showAssessment.value = false
}

const selectAssessment = (section) => {
    if (!allLessonsWatched(section.id)) return
    activeModule.value = section
    activeLesson.value = null
    showAssessment.value = true
    answers.value = new Array(section.questions.length).fill(null)
}

const handleLessonEnd = async () => {
    if (activeLesson.value) {
        await markAsWatched(activeLesson.value.id)
    }
}

const handleAssessmentSubmit = async () => {
    const result = await submitAssessment(activeModule.value.id, answers.value)
    if (result?.assessmentPassed) {
        showSuccessModal.value = true
        showAssessment.value = false
    }
}

const isWatched = (id) => {
    const progress = myInduction.value?.sectionProgress?.find(p => p.watchedLessonIds.includes(id))
    return !!progress
}

const allLessonsWatched = (sectionId) => {
    const progress = myInduction.value?.sectionProgress?.find(p => p.sectionId === sectionId)
    return progress?.allLessonsWatched
}

const isAssessmentPassed = (sectionId) => {
    const progress = myInduction.value?.sectionProgress?.find(p => p.sectionId === sectionId)
    return progress?.assessmentPassed
}

const isModuleComplete = (sectionId) => {
    const progress = myInduction.value?.sectionProgress?.find(p => p.sectionId === sectionId)
    return progress?.allLessonsWatched && (progress.assessmentPassed || !progress.section.questions?.length)
}

const isAssessmentComplete = computed(() => {
    if (!activeModule.value?.questions) return true
    return answers.value.length === activeModule.value.questions.length && !answers.value.includes(null)
})

definePageMeta({
    layout: 'empty'
})
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: all 0.4s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
  transform: translateY(20px);
}

.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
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
