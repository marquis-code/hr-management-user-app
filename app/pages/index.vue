<template>
  <div class="min-h-screen bg-[#FDFDFF] selection:bg-primary-light/30 selection:text-primary-dark font-sans scroll-smooth">
    <!-- Navbar -->
    <nav class="fixed top-0 w-full z-[100] border-b border-gray-100/50 bg-white/70 backdrop-blur-xl">
      <div class="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div class="flex items-center space-x-3">
          <div class="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
            <ShieldCheckIcon class="w-6 h-6 text-white" />
          </div>
          <div class="flex flex-col">
             <span class="text-xl font-bold tracking-tight text-gray-900 leading-none">Capital Field</span>
             <span class="text-sm font-semibold text-primary mt-1">HR Management</span>
          </div>
        </div>
        
        <!-- Desktop Nav -->
        <div class="hidden lg:flex items-center space-x-10 text-sm font-bold text-gray-500">
          <a href="#features" class="hover:text-primary transition-colors">Platform</a>
          <a href="#governance" class="hover:text-primary transition-colors">Governance</a>
          <a href="#security" class="hover:text-primary transition-colors">Security</a>
        </div>

        <div class="flex items-center space-x-4">
          <NuxtLink to="/login" class="hidden sm:block text-sm font-bold text-gray-600 hover:text-primary transition-colors">Sign in</NuxtLink>
          <NuxtLink to="/login" class="px-6 py-2.5 bg-primary text-white text-sm font-bold rounded-full hover:bg-primary-dark hover:-translate-y-0.5 transition-all active:scale-95">
            Launch App
          </NuxtLink>
          <button @click="isMenuOpen = !isMenuOpen" class="lg:hidden p-2 text-gray-600">
              <MenuIcon v-if="!isMenuOpen" class="w-6 h-6" />
              <XIcon v-else class="w-6 h-6" />
          </button>
        </div>
      </div>

      <!-- Mobile Menu -->
      <Transition 
        enter-active-class="transition duration-300 ease-out"
        enter-from-class="opacity-0 -translate-y-4"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-4"
      >
        <div v-if="isMenuOpen" class="lg:hidden bg-white border-b border-gray-100 p-8 space-y-6">
            <div class="flex flex-col space-y-6 text-base font-medium text-gray-600">
                <a @click="isMenuOpen = false" href="#features" class="hover:text-primary transition-colors">Platform</a>
                <a @click="isMenuOpen = false" href="#governance" class="hover:text-primary transition-colors">Governance</a>
                <a @click="isMenuOpen = false" href="#security" class="hover:text-primary transition-colors">Security</a>
            </div>
            <div class="pt-6 border-t border-gray-50 flex flex-col space-y-4">
                <NuxtLink to="/login" class="text-center py-4 text-base font-semibold text-gray-900 border border-gray-100 rounded-2xl">Sign In</NuxtLink>
            </div>
        </div>
      </Transition>
    </nav>

    <!-- Hero Section -->
    <section class="pt-32 lg:pt-48 pb-20 lg:pb-32 relative overflow-hidden">
      <!-- Decorative Background Elements -->
      <div class="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[800px] h-[800px] bg-primary-light/5 rounded-full blur-3xl opacity-50 -z-10"></div>
      <div class="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-3xl opacity-50 -z-10"></div>

      <div class="max-w-7xl mx-auto px-6">
        <div class="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div class="space-y-10 text-center lg:text-left">
            <div class="inline-flex items-center px-4 py-2 bg-primary-light/10 border border-primary-light/20 rounded-full mx-auto lg:mx-0 animate-fade-in-up">
              <span class="w-2 h-2 bg-primary rounded-full mr-3 animate-pulse"></span>
              <span class="text-sm font-bold text-primary">Enterprise Ready • 2026 Edition</span>
            </div>
            <h1 class="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-gray-900 leading-[1.1] animate-fade-in-up delay-100">
                Empowering the heart of <br/>
                <span class="text-primary">Capital Field's</span> workforce.
            </h1>
            <p class="text-lg lg:text-xl text-gray-500 max-w-xl leading-relaxed mx-auto lg:mx-0 font-medium animate-fade-in-up delay-200">
              A modern human resource management ecosystem designed for excellence, clarity, and African-focused workforce management.
            </p>
            <div class="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4 animate-fade-in-up delay-300">
              <NuxtLink to="/login" class="w-full sm:w-auto px-10 py-5 bg-primary text-white text-base font-bold rounded-2xl text-center hover:bg-primary-dark hover:-translate-y-1 transition-all active:scale-95 shadow-xl shadow-primary/20">
                Access Platform
              </NuxtLink>
              <a href="#governance" class="w-full sm:w-auto px-10 py-5 bg-white text-gray-700 border border-gray-100 text-base font-bold rounded-2xl text-center hover:bg-gray-50 hover:border-gray-300 transition-all">
                Learn More
              </a>
            </div>
            
            <!-- Quick Stats -->
            <div class="grid grid-cols-3 gap-8 pt-10 border-t border-gray-100">
                <div v-for="stat in stats" :key="stat.label">
                    <div class="text-2xl font-bold text-gray-900">{{ stat.value }}</div>
                    <div class="text-sm text-gray-400 font-bold uppercase tracking-widest mt-1">{{ stat.label }}</div>
                </div>
            </div>
          </div>

          <!-- Animated Hero Carousel -->
          <div class="relative mt-12 lg:mt-0 h-[400px] lg:h-[550px] group">
            <div class="absolute -inset-10 bg-gradient-to-tr from-primary-light/20 to-secondary/10 rounded-[4rem] blur-3xl opacity-30 animate-pulse"></div>
            
            <div class="relative h-full w-full overflow-hidden rounded-[3rem] border border-gray-100 bg-white p-3">
              <TransitionGroup name="carousel" tag="div" class="relative h-full w-full overflow-hidden rounded-[2.5rem]">
                <div 
                  v-for="(slide, index) in carouselSlides" 
                  :key="slide.image"
                  v-show="currentSlide === index"
                  class="absolute inset-0 w-full h-full"
                >
                  <img 
                    :src="slide.image" 
                    :alt="slide.title"
                    class="w-full h-full object-cover transform scale-110"
                  />
                  <!-- Overlay Content -->
                  <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-10 text-white">
                    <h3 class="text-2xl font-bold mb-2">{{ slide.title }}</h3>
                    <p class="text-sm text-white/80 font-medium">{{ slide.description }}</p>
                  </div>
                </div>
              </TransitionGroup>

              <!-- Carousel Indicators -->
              <div class="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3 z-20">
                <button 
                  v-for="(_, index) in carouselSlides" 
                  :key="index"
                  @click="currentSlide = index"
                  :class="[
                    'h-1.5 rounded-full transition-all duration-500',
                    currentSlide === index ? 'w-8 bg-primary' : 'w-2 bg-white/50 hover:bg-white'
                  ]"
                ></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section id="features" class="py-24 lg:py-40 bg-white relative overflow-hidden">
        <div class="absolute top-1/2 left-0 -translate-x-1/2 w-[500px] h-[500px] bg-primary-light/5 rounded-full blur-3xl opacity-30"></div>
        <div class="max-w-7xl mx-auto px-6 relative z-10">
            <div class="max-w-3xl mb-16 lg:mb-24 space-y-4 text-center lg:text-left mx-auto lg:mx-0">
                <h2 class="text-sm font-bold text-primary uppercase tracking-[0.2em]">Platform Core</h2>
                <p class="text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 leading-tight">Everything you need to manage your excellence.</p>
            </div>
            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div v-for="feature in features" :key="feature.title" class="group p-10 border border-gray-100 rounded-[2.5rem] hover:border-primary-light/50 transition-all duration-500 bg-white relative overflow-hidden shadow-sm hover:shadow-xl">
                    <div class="absolute top-0 right-0 w-32 h-32 bg-primary-light/10 rounded-bl-full -mr-16 -mt-16 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div class="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-10 group-hover:bg-primary transition-colors">
                        <component :is="feature.icon" class="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                    </div>
                    <h3 class="text-2xl font-bold mb-4 text-gray-900 tracking-tight">{{ feature.title }}</h3>
                    <p class="text-base text-gray-500 leading-relaxed font-medium">{{ feature.description }}</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Governance Section -->
    <section id="governance" class="py-24 lg:py-40 bg-gray-50/50">
        <div class="max-w-7xl mx-auto px-6">
            <div class="grid lg:grid-cols-2 gap-24 items-center">
                <div class="order-2 lg:order-1 relative">
                    <div class="absolute -inset-10 bg-primary/10 rounded-full blur-3xl opacity-30 animate-pulse"></div>
                    <div class="relative rounded-[3rem] overflow-hidden border border-gray-100 shadow-2xl">
                        <img src="/img/carousel_governance.png" alt="Governance" class="w-full h-auto" />
                    </div>
                </div>
                <div class="order-1 lg:order-2 space-y-8">
                    <div class="inline-flex items-center px-4 py-2 bg-secondary/10 border border-secondary/20 rounded-full">
                      <span class="w-2 h-2 bg-secondary rounded-full mr-3"></span>
                      <span class="text-sm font-bold text-secondary uppercase tracking-widest">Regulatory Compliance</span>
                    </div>
                    <h2 class="text-4xl lg:text-6xl font-bold tracking-tight text-gray-900 leading-tight">Institutional grade governance.</h2>
                    <p class="text-lg text-gray-500 font-medium leading-relaxed">
                        Our platform ensures full compliance with regional and international labor laws, providing automated auditing and verifiable transparency for every HR action taken.
                    </p>
                    <ul class="space-y-4">
                        <li v-for="item in governanceItems" :key="item" class="flex items-center space-x-4 text-gray-700 font-bold">
                            <div class="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                <CheckIcon class="w-4 h-4" />
                            </div>
                            <span>{{ item }}</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </section>

    <!-- Security Section -->
    <section id="security" class="py-24 lg:py-40 bg-white relative">
        <div class="max-w-7xl mx-auto px-6 text-center">
            <div class="max-w-3xl mx-auto space-y-8">
                <div class="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-10">
                    <FingerprintIcon class="w-10 h-10 text-primary" />
                </div>
                <h2 class="text-4xl lg:text-6xl font-bold tracking-tight text-gray-900 leading-tight">Secured at every layer.</h2>
                <p class="text-lg text-gray-500 font-medium leading-relaxed">
                    Data privacy is our top priority. We employ end-to-end encryption, multi-factor authentication, and strict role-based access controls to protect your organization's sensitive information.
                </p>
                <div class="grid sm:grid-cols-2 gap-6 pt-10">
                    <div v-for="s in securityFeatures" :key="s.title" class="p-8 border border-gray-100 rounded-3xl bg-gray-50/50 text-left hover:border-primary/30 transition-all group">
                        <div class="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-primary transition-colors">
                            <component :is="s.icon" class="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                        </div>
                        <h3 class="text-xl font-bold mb-2 text-gray-900">{{ s.title }}</h3>
                        <p class="text-sm text-gray-500 font-medium">{{ s.description }}</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- CTA Section -->
    <section class="py-24 lg:py-40">
        <div class="max-w-7xl mx-auto px-6">
            <div class="relative bg-primary rounded-[4rem] p-12 lg:p-24 overflow-hidden shadow-2xl shadow-primary/20">
                <div class="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-white/10 rounded-full blur-3xl"></div>
                <div class="relative z-10 text-center space-y-10">
                    <h2 class="text-4xl lg:text-7xl font-bold text-white tracking-tight leading-tight">Ready to transform your <br/> HR experience?</h2>
                    <p class="text-xl text-white/80 font-medium max-w-2xl mx-auto">
                        Join the most innovative HR ecosystem built for the unique needs of African corporate excellence.
                    </p>
                    <div class="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6">
                        <NuxtLink to="/login" class="px-12 py-6 bg-white text-primary text-lg font-bold rounded-2xl hover:scale-105 transition-all shadow-xl">Get Started Now</NuxtLink>
                        <a href="mailto:support@capitalfield.com" class="px-12 py-6 bg-primary-dark text-white text-lg font-bold rounded-2xl border border-white/20 hover:bg-primary transition-all">Contact Sales</a>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="py-16 lg:py-24 border-t border-gray-100 bg-[#FDFDFF]">
        <div class="max-w-7xl mx-auto px-6">
            <div class="flex flex-col lg:flex-row items-start justify-between gap-16">
                <div class="space-y-6 max-w-xs">
                    <div class="flex items-center space-x-3">
                        <div class="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                            <ShieldCheckIcon class="w-5 h-5 text-white" />
                        </div>
                        <span class="text-lg font-bold text-gray-900 leading-none">Capital Field</span>
                    </div>
                    <p class="text-sm text-gray-500 font-medium leading-relaxed">
                        Institutional HR management and payroll solutions for the modern African workforce.
                    </p>
                </div>
                
                <div class="grid grid-cols-2 sm:grid-cols-3 gap-16 lg:gap-32">
                    <div class="space-y-6">
                        <h4 class="text-sm font-bold text-gray-900 uppercase tracking-widest">Platform</h4>
                        <ul class="space-y-4 text-sm font-semibold text-gray-500">
                            <li><a href="#features" class="hover:text-primary transition-colors">Features</a></li>
                            <li><a href="#governance" class="hover:text-primary transition-colors">Governance</a></li>
                            <li><a href="#security" class="hover:text-primary transition-colors">Security</a></li>
                        </ul>
                    </div>
                    <div class="space-y-6">
                        <h4 class="text-sm font-bold text-gray-900 uppercase tracking-widest">Company</h4>
                        <ul class="space-y-4 text-sm font-semibold text-gray-500">
                            <li><a href="#" class="hover:text-primary transition-colors">About Us</a></li>
                            <li><a href="#" class="hover:text-primary transition-colors">Contact</a></li>
                            <li><a href="#" class="hover:text-primary transition-colors">Support</a></li>
                        </ul>
                    </div>
                    <div class="space-y-6">
                        <h4 class="text-sm font-bold text-gray-900 uppercase tracking-widest">Legal</h4>
                        <ul class="space-y-4 text-sm font-semibold text-gray-500">
                            <li><a href="#" class="hover:text-primary transition-colors">Privacy Policy</a></li>
                            <li><a href="#" class="hover:text-primary transition-colors">Terms of Service</a></li>
                        </ul>
                    </div>
                </div>
            </div>
            
            <div class="mt-16 pt-8 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                <p class="text-sm text-gray-400 font-bold uppercase tracking-widest">© 2026 Capital Field. All rights reserved.</p>
                <div class="flex space-x-6">
                    <!-- Social icons could go here -->
                </div>
            </div>
        </div>
    </footer>
  </div>
</template>

<script setup>
import { 
    ShieldCheckIcon, 
    LayersIcon, 
    ZapIcon, 
    UsersIcon, 
    ChevronRightIcon, 
    FingerprintIcon, 
    ActivityIcon,
    MenuIcon,
    XIcon,
    CheckIcon,
    LockIcon,
    ShieldIcon,
    EyeIcon
} from 'lucide-vue-next'

definePageMeta({
  layout: false
})

const isMenuOpen = ref(false)
const currentSlide = ref(0)

// Carousel Logic
const carouselSlides = [
    {
        image: '/img/carousel_payroll.png',
        title: 'Strategic Analytics',
        description: 'Advanced payroll processing and workforce insights at your fingertips.'
    },
    {
        image: '/img/carousel_governance.png',
        title: 'Institutional Governance',
        description: 'Built-in compliance and regulatory oversight for every HR lifecycle.'
    },
    {
        image: '/img/carousel_culture.png',
        title: 'Positive Workplace Culture',
        description: 'Empowering collaboration and employee growth across your organization.'
    }
]

onMounted(() => {
    setInterval(() => {
        currentSlide.value = (currentSlide.value + 1) % carouselSlides.length
    }, 5000)
})

const stats = [
    { value: '500+', label: 'Employees Managed' },
    { value: '99.9%', label: 'Payroll Accuracy' },
    { value: '24/7', label: 'Compliance Audit' }
]

const features = [
    {
        title: 'Personnel Management',
        description: 'Comprehensive lifecycle management with automated onboarding and real-time mapping of your workforce.',
        icon: UsersIcon
    },
    {
        title: 'Payroll Flow',
        description: 'Zero-error payroll processing with automated compliance and deep audit trails for complete transparency.',
        icon: ZapIcon
    },
    {
        title: 'Strategic Analytics',
        description: 'Deep visibility with verifiable audit logs and performance analytics across all subsidiaries and departments.',
        icon: ActivityIcon
    }
]

const governanceItems = [
    'Automated Compliance Monitoring',
    'Auditable Transaction Logs',
    'Regulatory Data Sovereignty',
    'Policy Enforcement Engines',
    'Multi-Entity Governance Support'
]

const securityFeatures = [
    {
        title: '256-bit Encryption',
        description: 'All sensitive data is encrypted at rest and in transit using bank-grade protocols.',
        icon: LockIcon
    },
    {
        title: 'Multi-Factor Auth',
        description: 'Secure OTP layers for all administrative and employee login sessions.',
        icon: ShieldIcon
    },
    {
        title: 'Audit Logs',
        description: 'Immutable logs of every action performed on the platform for complete accountability.',
        icon: EyeIcon
    },
    {
        title: 'Role-Based Access',
        description: 'Granular permissions ensuring employees only see what is relevant to their role.',
        icon: UsersIcon
    }
]
</script>

<style scoped>
.carousel-enter-active,
.carousel-leave-active {
  transition: all 1s ease;
}

.carousel-enter-from {
  opacity: 0;
  transform: scale(1.1) translateX(100px);
}

.carousel-leave-to {
  opacity: 0;
  transform: scale(1.1) translateX(-100px);
}

/* Entrance Animations */
.animate-fade-in-up {
  animation: fadeInUp 0.8s ease-out forwards;
  opacity: 0;
}

.delay-100 { animation-delay: 0.1s; }
.delay-200 { animation-delay: 0.2s; }
.delay-300 { animation-delay: 0.3s; }

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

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
