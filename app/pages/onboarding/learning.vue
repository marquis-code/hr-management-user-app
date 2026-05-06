<template>
  <div class="space-y-12 font-sans pb-20">
    <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
      <div>
        <h1 class="text-3xl font-bold text-gray-900 tracking-tight">Learning Academy</h1>
        <p class="text-base text-gray-500 mt-1 font-medium">Empowering your career growth through strategic training and assessment.</p>
      </div>
      <div class="flex items-center space-x-4">
        <div class="px-6 py-3.5 bg-primary/5 border border-primary/10 rounded-2xl flex items-center space-x-3">
            <TrophyIcon class="w-5 h-5 text-primary" />
            <span class="text-sm font-bold text-gray-900">12 Certifications Earned</span>
        </div>
      </div>
    </div>

    <!-- Courses Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
      <div v-for="course in courses" :key="course.id" class="card group flex flex-col bg-white border border-gray-100 rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl hover:border-primary/20 transition-all duration-500">
        <div class="aspect-video bg-gray-50 relative overflow-hidden">
          <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 bg-gray-900/40 backdrop-blur-[2px] z-10">
             <div class="w-16 h-16 bg-white rounded-full flex items-center justify-center text-primary scale-90 group-hover:scale-100 transition-transform duration-500 shadow-xl">
                <PlayIcon class="w-7 h-7 fill-current" />
             </div>
          </div>
          <div class="absolute top-6 right-6 px-4 py-1.5 bg-white/90 backdrop-blur-md rounded-xl text-[11px] font-black uppercase tracking-widest text-primary shadow-sm z-20 border border-primary/10">
            {{ course.lessons.length }} Curated Lessons
          </div>
          <img :src="`/img/course_${course.id}.png`" v-if="course.id === '1' || course.id === '2'" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
          <div v-else class="w-full h-full bg-gradient-to-br from-gray-100 to-gray-50 flex items-center justify-center">
             <BookOpenIcon class="w-16 h-16 text-gray-200" />
          </div>
        </div>
        
        <div class="p-8 space-y-6 flex-1 flex flex-col">
          <div class="flex-1">
            <h3 class="font-bold text-xl text-gray-900 tracking-tight leading-tight group-hover:text-primary transition-colors">{{ course.title }}</h3>
            <p class="text-sm text-gray-500 mt-3 line-clamp-2 font-medium leading-relaxed">{{ course.description }}</p>
          </div>

          <div class="flex items-center justify-between pt-6 border-t border-gray-50">
            <div class="flex items-center space-x-2 text-sm font-bold text-gray-400">
              <CheckCircleIcon class="w-4 h-4 text-green-500" />
              <span>Assessment Ready</span>
            </div>
            <button @click="startCourse(course)" class="text-sm font-bold text-primary hover:underline underline-offset-4">Launch Academy</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Learning Progress (Visual) -->
    <div class="card p-12 bg-gray-900 text-white rounded-[3rem] relative overflow-hidden shadow-2xl shadow-gray-200">
        <div class="absolute top-0 right-0 -translate-y-1/3 translate-x-1/4 w-96 h-96 bg-primary rounded-full blur-[120px] opacity-20"></div>
        <div class="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div class="space-y-4 text-center lg:text-left">
                <h3 class="text-3xl font-bold tracking-tight">Global Learning Velocity</h3>
                <p class="text-base text-gray-400 font-medium max-w-lg">Track how your department stacks up against company-wide professional development benchmarks.</p>
            </div>
            <div class="flex items-center space-x-12">
                <div class="text-center">
                    <p class="text-4xl font-black text-white tracking-tight">84%</p>
                    <p class="text-xs font-bold text-gray-500 uppercase tracking-widest mt-2">Completion rate</p>
                </div>
                <div class="h-12 w-px bg-white/10 hidden sm:block"></div>
                <div class="text-center">
                    <p class="text-4xl font-black text-primary tracking-tight">4.8/5</p>
                    <p class="text-xs font-bold text-gray-500 uppercase tracking-widest mt-2">Avg. Score</p>
                </div>
            </div>
        </div>
    </div>

    <!-- Course Player Overlay -->
    <Transition name="slide-up">
        <div v-if="activeCourse" class="fixed inset-0 bg-white z-[200] flex flex-col lg:flex-row overflow-hidden font-sans">
            <div class="flex-1 bg-gray-900 flex flex-col relative">
                <div class="h-20 border-b border-white/5 px-8 flex items-center justify-between bg-black/40 backdrop-blur-xl absolute top-0 w-full z-20">
                    <div class="flex items-center space-x-4">
                        <button @click="activeCourse = null" class="p-2 text-white hover:bg-white/10 rounded-xl transition-all">
                            <ChevronLeftIcon class="w-6 h-6" />
                        </button>
                        <div>
                            <h2 class="text-white font-bold text-base tracking-tight">{{ currentLesson?.title || activeCourse.title }}</h2>
                            <p class="text-xs text-gray-500 font-bold uppercase tracking-widest mt-0.5">{{ activeCourse.title }}</p>
                        </div>
                    </div>
                    <div class="flex items-center space-x-3 text-white text-sm font-bold bg-white/5 px-4 py-2 rounded-xl border border-white/10">
                        <MonitorPlayIcon class="w-4 h-4 opacity-60" />
                        <span>Streaming 4K</span>
                    </div>
                </div>

                <div class="flex-1 flex items-center justify-center p-8 lg:p-20 pt-32 pb-32">
                    <div class="w-full h-full max-w-5xl bg-black rounded-[2.5rem] shadow-2xl flex items-center justify-center border border-white/5 relative overflow-hidden group/video">
                        <video v-if="currentLesson" :src="currentLesson.videoUrl" controls class="w-full h-full rounded-[2.5rem]"></video>
                        <div v-else class="text-white text-center">
                            <TvIcon class="w-20 h-20 mx-auto mb-6 text-gray-800 animate-pulse" />
                            <p class="text-sm font-bold uppercase tracking-widest text-gray-600">Secure Node Initializing...</p>
                        </div>
                    </div>
                </div>

                <div class="h-24 bg-black/40 backdrop-blur-xl border-t border-white/5 px-10 flex items-center justify-between absolute bottom-0 w-full z-20">
                    <div class="flex items-center space-x-8">
                        <button class="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors group">
                            <SkipBackIcon class="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                            <span class="text-sm font-bold">Previous</span>
                        </button>
                        <button class="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors group">
                            <span class="text-sm font-bold">Next Lesson</span>
                            <SkipForwardIcon class="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                    <button v-if="isLastLesson" @click="showAssessment = true" class="px-10 py-3.5 bg-primary text-white text-sm font-bold rounded-2xl hover:bg-primary-dark transition-all shadow-xl shadow-primary/20 flex items-center space-x-3">
                        <CheckCircleIcon class="w-5 h-5" />
                        <span>Take Final Assessment</span>
                    </button>
                </div>
            </div>

            <aside class="w-full lg:w-[400px] bg-white border-l border-gray-100 h-full flex flex-col relative z-30">
                <div class="p-10 border-b border-gray-50 bg-gray-50/10">
                    <h3 class="text-sm font-black uppercase tracking-widest text-gray-400">Academy Syllabus</h3>
                    <div class="mt-6 h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                        <div class="h-full bg-primary" style="width: 45%"></div>
                    </div>
                    <p class="text-xs font-bold text-gray-400 mt-3 uppercase tracking-widest">45% Progress Achieved</p>
                </div>
                <div class="flex-1 overflow-y-auto divide-y divide-gray-50 custom-scrollbar">
                    <button 
                      v-for="(lesson, idx) in activeCourse.lessons" 
                      :key="lesson.id"
                      @click="currentLesson = lesson"
                      class="w-full p-8 text-left hover:bg-gray-50 transition-all group flex items-start space-x-6 relative overflow-hidden"
                      :class="{ 'bg-primary-light/5': currentLesson?.id === lesson.id }"
                    >
                        <div v-if="currentLesson?.id === lesson.id" class="absolute left-0 top-0 w-1.5 h-full bg-primary"></div>
                        <span class="text-sm font-black text-gray-300 group-hover:text-primary transition-colors">0{{ idx + 1 }}</span>
                        <div class="flex-1">
                            <p class="text-sm font-bold transition-colors" :class="{ 'text-primary': currentLesson?.id === lesson.id, 'text-gray-900': currentLesson?.id !== lesson.id }">
                                {{ lesson.title }}
                            </p>
                            <p class="text-xs font-bold text-gray-400 mt-2 uppercase tracking-widest">12:45 Duration</p>
                        </div>
                    </button>
                </div>
            </aside>

            <!-- Assessment Modal -->
            <Transition name="fade">
                <div v-if="showAssessment" class="fixed inset-0 bg-gray-900/60 backdrop-blur-xl z-[300] flex items-center justify-center p-6">
                    <div class="bg-white rounded-[3rem] max-w-2xl w-full p-12 space-y-12 shadow-2xl relative overflow-hidden">
                        <div class="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                            <TrophyIcon class="w-32 h-32 text-primary" />
                        </div>
                        <div class="space-y-3 relative z-10">
                            <h3 class="text-3xl font-bold text-gray-900 tracking-tight">Final Assessment</h3>
                            <p class="text-base text-gray-500 font-medium">{{ activeCourse.title }}</p>
                        </div>
                        
                        <div class="space-y-12 relative z-10 max-h-[400px] overflow-y-auto pr-4 custom-scrollbar">
                            <div v-for="(q, idx) in activeCourse.assessments" :key="q.id" class="space-y-6">
                                <p class="text-base font-bold text-gray-900 leading-tight">{{ idx + 1 }}. {{ q.question }}</p>
                                <div class="grid grid-cols-1 gap-4">
                                    <button 
                                      v-for="(opt, oIdx) in q.options" 
                                      :key="oIdx"
                                      @click="answers[idx] = oIdx"
                                      class="p-5 text-left border-2 rounded-[1.5rem] transition-all text-sm font-bold"
                                      :class="answers[idx] === oIdx ? 'border-primary bg-primary-light/5 text-primary shadow-lg shadow-primary/5' : 'border-gray-50 hover:border-primary/20 text-gray-600'"
                                    >
                                        {{ opt }}
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div class="flex items-center space-x-6 pt-6 relative z-10">
                            <button @click="showAssessment = false" class="flex-1 px-8 py-5 bg-gray-50 text-sm font-bold text-gray-500 rounded-2xl hover:bg-gray-100 transition-all">Review Content</button>
                            <button @click="submitAssessment" class="flex-1 px-8 py-5 bg-primary text-white text-sm font-bold rounded-2xl hover:bg-primary-dark transition-all shadow-xl shadow-primary/20">Submit Final Score</button>
                        </div>
                    </div>
                </div>
            </Transition>
        </div>
    </Transition>
  </div>
</template>

<script setup>
import { 
    PlayCircleIcon, 
    BookOpenIcon, 
    TvIcon, 
    ChevronLeftIcon, 
    TrophyIcon, 
    CheckCircleIcon, 
    PlayIcon, 
    MonitorPlayIcon,
    SkipBackIcon,
    SkipForwardIcon
} from 'lucide-vue-next'

const activeCourse = ref(null)
const currentLesson = ref(null)
const showAssessment = ref(false)
const answers = ref([])

const courses = ref([
  {
    id: '1',
    title: 'Institutional Culture & Ethics',
    description: 'Learn the core principles, communication standards, and operational protocols of the Capital Field workforce.',
    lessons: [
      { id: 'l1', title: 'Our Core Corporate Mandate', videoUrl: '#' },
      { id: 'l2', title: 'Communication Protocols', videoUrl: '#' },
      { id: 'l3', title: 'Operational Reporting Lines', videoUrl: '#' },
    ],
    assessments: [
      { id: 'a1', question: 'What is our primary inter-departmental communication protocol?', options: ['Official Intranet', 'Secure Email Gateway', 'Instant Messaging', 'Physical Circulars'], correct: 1 },
      { id: 'a2', question: 'When are organizational sync sessions mandatory?', options: ['Monday 08:00', 'Friday 16:00', 'Quarterly Review', 'Monthly Townhall'], correct: 0 }
    ]
  },
  {
    id: '2',
    title: 'Cyber-Security & Governance 2024',
    description: 'Mission-critical security training covering data sovereignty, encryption standards, and digital hygiene.',
    lessons: [
      { id: 'l4', title: 'Advanced Digital Hygiene', videoUrl: '#' },
      { id: 'l5', title: 'Data Sovereignty Compliance', videoUrl: '#' },
    ],
    assessments: [
      { id: 'a3', question: 'What is the required standard for password complexity?', options: ['Minimum 8 characters', 'Alphanumeric with symbols', '256-bit rotating keys', 'Institutional defaults'], correct: 2 }
    ]
  }
])

const isLastLesson = computed(() => {
    if (!activeCourse.value || !currentLesson.value) return false
    return activeCourse.value.lessons.indexOf(currentLesson.value) === activeCourse.value.lessons.length - 1
})

const startCourse = (course) => {
    activeCourse.value = course
    currentLesson.value = course.lessons[0]
}

const submitAssessment = () => {
    alert('Strategic assessment submitted. Your score is being computed.')
    showAssessment.value = false
    activeCourse.value = null
}
</script>

<style scoped>
.slide-up-enter-active, .slide-up-leave-active {
  transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}
.slide-up-enter-from {
  opacity: 0;
  transform: translateY(100%);
}
.slide-up-leave-to {
  opacity: 0;
  transform: translateY(100%);
}

.fade-enter-active, .fade-leave-active {
  transition: all 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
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
