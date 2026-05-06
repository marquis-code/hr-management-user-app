<template>
  <div v-if="selectedProgram" class="space-y-12 font-sans pb-20">
    <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
      <div class="flex items-center space-x-6">
        <button @click="navigateTo('/admin/induction')" class="p-3 bg-white border border-gray-100 rounded-2xl text-gray-400 hover:text-gray-900 transition-all shadow-sm">
            <ChevronLeftIcon class="w-6 h-6" />
        </button>
        <div>
            <div class="flex items-center space-x-3 mb-1">
                <h1 class="text-3xl font-bold text-gray-900 tracking-tight">{{ selectedProgram.title }}</h1>
                <span class="px-3 py-1 bg-gray-100 rounded-lg text-[10px] font-black uppercase tracking-widest text-gray-400 border border-gray-200">
                    {{ selectedProgram.status }}
                </span>
            </div>
            <p class="text-base text-gray-500 font-medium">{{ selectedProgram.description }}</p>
        </div>
      </div>
      <div class="flex items-center space-x-4">
        <button @click="publishProgram(selectedProgram.id)" v-if="selectedProgram.status === 'DRAFT'" class="px-8 py-3.5 bg-gray-900 text-white text-sm font-bold rounded-2xl hover:bg-black transition-all shadow-xl shadow-black/10 flex items-center space-x-3">
          <GlobeIcon class="w-5 h-5" />
          <span>Publish Curriculum</span>
        </button>
        <button @click="showAddModuleModal = true" class="px-8 py-3.5 bg-primary text-white text-sm font-bold rounded-2xl hover:bg-primary-dark transition-all shadow-xl shadow-primary/20 flex items-center space-x-3">
          <PlusIcon class="w-5 h-5" />
          <span>Add Section</span>
        </button>
      </div>
    </div>

    <!-- Sections List -->
    <div class="space-y-10">
        <div v-for="(section, sIdx) in selectedProgram.sections" :key="section.id" class="card border border-gray-100 rounded-[3rem] bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
            <div class="p-10 bg-gray-50/30 border-b border-gray-50 flex items-center justify-between">
                <div class="flex items-center space-x-6">
                    <div class="w-12 h-12 bg-white rounded-2xl border border-gray-100 flex items-center justify-center font-black text-gray-400">
                        {{ sIdx + 1 }}
                    </div>
                    <div>
                        <h3 class="text-xl font-bold text-gray-900 tracking-tight">{{ section.title }}</h3>
                        <p class="text-sm text-gray-500 font-medium mt-0.5">{{ section.description || 'Section objective not defined' }}</p>
                    </div>
                </div>
                <div class="flex items-center space-x-4">
                    <button @click="openLessonModal(section)" class="px-5 py-2.5 bg-white border border-gray-100 text-xs font-bold text-gray-600 rounded-xl hover:border-primary hover:text-primary transition-all">Add Lesson</button>
                    <button @click="openQuestionModal(section)" class="px-5 py-2.5 bg-white border border-gray-100 text-xs font-bold text-gray-600 rounded-xl hover:border-primary hover:text-primary transition-all">Add Question</button>
                    <button class="p-2.5 text-red-400 hover:text-red-600 transition-colors">
                        <Trash2Icon class="w-5 h-5" />
                    </button>
                </div>
            </div>

            <div class="p-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
                <!-- Lessons -->
                <div class="space-y-6">
                    <div class="flex items-center justify-between px-2">
                        <h4 class="text-xs font-black text-gray-400 uppercase tracking-widest">Lessons ({{ section.lessons?.length || 0 }})</h4>
                    </div>
                    <div class="space-y-4">
                        <div v-for="lesson in section.lessons" :key="lesson.id" class="p-5 bg-gray-50/50 border border-transparent hover:border-gray-100 rounded-2xl flex items-center justify-between group transition-all">
                            <div class="flex items-center space-x-4">
                                <div class="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-primary shadow-sm">
                                    <PlayIcon class="w-4 h-4 fill-current" />
                                </div>
                                <div>
                                    <p class="text-sm font-bold text-gray-900 tracking-tight">{{ lesson.title }}</p>
                                    <p v-if="lesson.durationMinutes" class="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">{{ lesson.durationMinutes }} Minutes</p>
                                </div>
                            </div>
                            <div class="opacity-0 group-hover:opacity-100 transition-opacity">
                                <button class="p-2 text-gray-400 hover:text-red-500"><TrashIcon class="w-4 h-4" /></button>
                            </div>
                        </div>
                        <div v-if="!section.lessons?.length" class="py-10 flex flex-col items-center justify-center bg-gray-50/20 rounded-2xl border border-dashed border-gray-100">
                            <VideoIcon class="w-8 h-8 text-gray-200 mb-3" />
                            <p class="text-xs font-bold text-gray-400 uppercase tracking-widest">No lessons added</p>
                        </div>
                    </div>
                </div>

                <!-- Questions -->
                <div class="space-y-6">
                    <div class="flex items-center justify-between px-2">
                        <h4 class="text-xs font-black text-gray-400 uppercase tracking-widest">Assessment ({{ section.questions?.length || 0 }} Questions)</h4>
                    </div>
                    <div class="space-y-4">
                        <div v-for="q in section.questions" :key="q.id" class="p-5 bg-gray-50/50 border border-transparent hover:border-gray-100 rounded-2xl flex items-center justify-between group transition-all">
                            <div class="flex items-center space-x-4">
                                <div class="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-orange-500 shadow-sm">
                                    <HelpCircleIcon class="w-4 h-4" />
                                </div>
                                <div class="flex-1">
                                    <p class="text-sm font-bold text-gray-900 tracking-tight line-clamp-1">{{ q.question }}</p>
                                    <p class="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">{{ q.options?.length }} Options</p>
                                </div>
                            </div>
                            <div class="opacity-0 group-hover:opacity-100 transition-opacity">
                                <button class="p-2 text-gray-400 hover:text-red-500"><TrashIcon class="w-4 h-4" /></button>
                            </div>
                        </div>
                        <div v-if="!section.questions?.length" class="py-10 flex flex-col items-center justify-center bg-gray-50/20 rounded-2xl border border-dashed border-gray-100">
                            <HelpCircleIcon class="w-8 h-8 text-gray-200 mb-3" />
                            <p class="text-xs font-bold text-gray-400 uppercase tracking-widest">No assessment questions</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div v-if="!selectedProgram.sections?.length" class="py-32 flex flex-col items-center justify-center space-y-8 bg-gray-50/30 rounded-[4rem] border-2 border-dashed border-gray-100">
            <div class="w-24 h-24 bg-white rounded-[2rem] shadow-sm flex items-center justify-center text-gray-200">
                <LayersIcon class="w-12 h-12" />
            </div>
            <div class="text-center space-y-2">
                <p class="text-xl font-bold text-gray-900 tracking-tight">Syllabus is Empty</p>
                <p class="text-base text-gray-500 font-medium max-w-sm mx-auto">Start building the onboarding experience by adding your first educational section.</p>
            </div>
            <button @click="showAddModuleModal = true" class="px-8 py-4 bg-gray-900 text-white text-sm font-bold rounded-2xl hover:bg-black transition-all shadow-xl shadow-black/10">Add First Section</button>
        </div>
    </div>

    <!-- Modals -->
    <!-- Add Section Modal -->
    <Transition name="fade">
        <div v-if="showAddModuleModal" class="fixed inset-0 bg-gray-900/60 backdrop-blur-xl z-[200] flex items-center justify-center p-6">
            <div class="bg-white border border-gray-100 rounded-[3rem] max-w-lg w-full p-12 space-y-10 shadow-2xl relative">
                <div>
                    <h3 class="text-2xl font-bold text-gray-900 tracking-tight">Add Learning Section</h3>
                    <p class="text-base text-gray-500 font-medium mt-1">A chapter or category of the induction.</p>
                </div>
                <div class="space-y-6">
                    <div class="space-y-2">
                        <label class="text-xs font-black text-gray-400 uppercase tracking-widest">Section Title</label>
                        <input v-model="newModule.title" type="text" class="block w-full bg-gray-50/50 border border-transparent focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 rounded-2xl py-4 px-6 text-sm font-bold text-gray-900 outline-none transition-all" placeholder="e.g. Workplace Ethics & Culture" />
                    </div>
                    <div class="space-y-2">
                        <label class="text-xs font-black text-gray-400 uppercase tracking-widest">Objective</label>
                        <textarea v-model="newModule.description" class="block w-full bg-gray-50/50 border border-transparent focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 rounded-2xl py-4 px-6 text-sm font-bold text-gray-900 outline-none transition-all h-32 resize-none" placeholder="What should the recruit learn here?"></textarea>
                    </div>
                </div>
                <div class="flex items-center space-x-4 pt-6">
                    <button @click="showAddModuleModal = false" class="flex-1 px-8 py-4 bg-gray-50 text-sm font-bold text-gray-500 rounded-2xl hover:bg-gray-100 transition-all">Cancel</button>
                    <button @click="handleAddModule" class="flex-1 px-8 py-4 bg-primary text-white text-sm font-bold rounded-2xl hover:bg-primary-dark transition-all shadow-xl shadow-primary/20">Add Section</button>
                </div>
            </div>
        </div>
    </Transition>

    <!-- Add Lesson Modal -->
    <Transition name="fade">
        <div v-if="showAddLessonModal" class="fixed inset-0 bg-gray-900/60 backdrop-blur-xl z-[200] flex items-center justify-center p-6">
            <div class="bg-white border border-gray-100 rounded-[3rem] max-w-lg w-full p-12 space-y-10 shadow-2xl relative">
                <div>
                    <h3 class="text-2xl font-bold text-gray-900 tracking-tight">Add Video Lesson</h3>
                    <p class="text-base text-gray-500 font-medium mt-1">Pre-recorded content for {{ activeModule?.title }}</p>
                </div>
                <div class="space-y-6">
                    <div class="space-y-2">
                        <label class="text-xs font-black text-gray-400 uppercase tracking-widest">Lesson Title</label>
                        <input v-model="newLesson.title" type="text" class="block w-full bg-gray-50/50 border border-transparent focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 rounded-2xl py-4 px-6 text-sm font-bold text-gray-900 outline-none transition-all" placeholder="e.g. Introduction from the CEO" />
                    </div>
                    <div class="space-y-2">
                        <label class="text-xs font-black text-gray-400 uppercase tracking-widest">Pre-recorded Video URL</label>
                        <input v-model="newLesson.videoUrl" type="text" class="block w-full bg-gray-50/50 border border-transparent focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 rounded-2xl py-4 px-6 text-sm font-bold text-gray-900 outline-none transition-all" placeholder="Vimeo, YouTube, or Cloud Storage Link" />
                    </div>
                    <div class="space-y-2">
                        <label class="text-xs font-black text-gray-400 uppercase tracking-widest">Estimated Duration (Min)</label>
                        <input v-model="newLesson.durationMinutes" type="number" class="block w-full bg-gray-50/50 border border-transparent focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 rounded-2xl py-4 px-6 text-sm font-bold text-gray-900 outline-none transition-all" />
                    </div>
                </div>
                <div class="flex items-center space-x-4 pt-6">
                    <button @click="showAddLessonModal = false" class="flex-1 px-8 py-4 bg-gray-50 text-sm font-bold text-gray-500 rounded-2xl hover:bg-gray-100 transition-all">Cancel</button>
                    <button @click="handleAddLesson" class="flex-1 px-8 py-4 bg-primary text-white text-sm font-bold rounded-2xl hover:bg-primary-dark transition-all shadow-xl shadow-primary/20">Add Lesson</button>
                </div>
            </div>
        </div>
    </Transition>

    <!-- Add Question Modal -->
    <Transition name="fade">
        <div v-if="showAddQuestionModal" class="fixed inset-0 bg-gray-900/60 backdrop-blur-xl z-[200] flex items-center justify-center p-6">
            <div class="bg-white border border-gray-100 rounded-[3rem] max-w-2xl w-full p-12 space-y-10 shadow-2xl relative">
                <div>
                    <h3 class="text-2xl font-bold text-gray-900 tracking-tight">Define Assessment Question</h3>
                    <p class="text-base text-gray-500 font-medium mt-1">Verification question for {{ activeModule?.title }}</p>
                </div>
                <div class="space-y-6">
                    <div class="space-y-2">
                        <label class="text-xs font-black text-gray-400 uppercase tracking-widest">Question</label>
                        <input v-model="newQuestion.question" type="text" class="block w-full bg-gray-50/50 border border-transparent focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 rounded-2xl py-4 px-6 text-sm font-bold text-gray-900 outline-none transition-all" placeholder="Ask something about the lessons..." />
                    </div>
                    <div class="space-y-4">
                        <label class="text-xs font-black text-gray-400 uppercase tracking-widest">Options (Select the correct one)</label>
                        <div v-for="(opt, idx) in newQuestion.options" :key="idx" class="flex items-center space-x-4">
                            <input type="radio" :value="idx" v-model="newQuestion.correctOptionIndex" class="w-5 h-5 text-primary focus:ring-primary border-gray-300" />
                            <input v-model="newQuestion.options[idx]" type="text" class="flex-1 bg-gray-50/50 border border-transparent focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/5 rounded-xl py-3 px-5 text-sm font-bold text-gray-900 outline-none transition-all" :placeholder="'Option ' + (idx + 1)" />
                        </div>
                    </div>
                </div>
                <div class="flex items-center space-x-4 pt-6">
                    <button @click="showAddQuestionModal = false" class="flex-1 px-8 py-4 bg-gray-50 text-sm font-bold text-gray-500 rounded-2xl hover:bg-gray-100 transition-all">Cancel</button>
                    <button @click="handleAddQuestion" class="flex-1 px-8 py-4 bg-primary text-white text-sm font-bold rounded-2xl hover:bg-primary-dark transition-all shadow-xl shadow-primary/20">Add Question</button>
                </div>
            </div>
        </div>
    </Transition>
  </div>
</template>

<script setup>
import { 
    ChevronLeftIcon, 
    PlusIcon, 
    GlobeIcon, 
    Trash2Icon, 
    TrashIcon,
    PlayIcon,
    HelpCircleIcon,
    VideoIcon,
    LayersIcon
} from 'lucide-vue-next'
import { useInduction } from '@/composables/modules/induction/useInduction'

const route = useRoute()
const { 
    loading, 
    selectedProgram, 
    fetchProgramDetails, 
    publishProgram,
    addModule,
    addLesson,
    addQuestion
} = useInduction()

const showAddModuleModal = ref(false)
const showAddLessonModal = ref(false)
const showAddQuestionModal = ref(false)
const activeModule = ref(null)

const newModule = ref({ title: '', description: '' })
const newLesson = ref({ title: '', videoUrl: '', durationMinutes: 5 })
const newQuestion = ref({ 
    question: '', 
    options: ['', '', '', ''], 
    correctOptionIndex: 0 
})

onMounted(async () => {
    await fetchProgramDetails(route.params.id)
})

const handleAddModule = async () => {
    await addModule(selectedProgram.value.id, newModule.value)
    showAddModuleModal.value = false
    newModule.value = { title: '', description: '' }
}

const openLessonModal = (section) => {
    activeModule.value = section
    showAddLessonModal.value = true
}

const handleAddLesson = async () => {
    await addLesson(activeModule.value.id, selectedProgram.value.id, newLesson.value)
    showAddLessonModal.value = false
    newLesson.value = { title: '', videoUrl: '', durationMinutes: 5 }
}

const openQuestionModal = (section) => {
    activeModule.value = section
    showAddQuestionModal.value = true
}

const handleAddQuestion = async () => {
    await addQuestion(activeModule.value.id, selectedProgram.value.id, newQuestion.value)
    showAddQuestionModal.value = false
    newQuestion.value = { question: '', options: ['', '', '', ''], correctOptionIndex: 0 }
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
