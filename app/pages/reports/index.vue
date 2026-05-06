<template>
  <div class="space-y-12 font-sans pb-20">
    <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
      <div>
        <h1 class="text-3xl font-bold text-gray-900 tracking-tight">Executive Analytics</h1>
        <p class="text-base text-gray-500 mt-1 font-medium">Strategic workforce insights and organizational performance metrics.</p>
      </div>
      <div class="flex items-center space-x-4">
        <select class="px-6 py-4 bg-white border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none cursor-pointer">
          <option>Q1 2024 (Jan - Mar)</option>
          <option>Q4 2023 (Oct - Dec)</option>
          <option>Custom Range</option>
        </select>
        <UiBaseButton variant="primary" size="lg" class="shadow-lg shadow-primary/10">
            <DownloadIcon class="w-5 h-5 mr-2" />
            <span>Generate Executive Report</span>
        </UiBaseButton>
      </div>
    </div>

    <!-- Top Level Metrics -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      <div v-for="stat in summaryStats" :key="stat.label" class="card p-8 bg-white border border-gray-100 rounded-[2.5rem] shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-500 group relative overflow-hidden">
        <div class="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-[4rem] -mr-8 -mt-8 group-hover:bg-primary/10 transition-colors"></div>
        <p class="text-sm font-bold text-gray-400 tracking-tight mb-4">{{ stat.label }}</p>
        <div class="flex items-end justify-between relative z-10">
          <h2 class="text-4xl font-bold text-gray-900 tracking-tight">{{ stat.value }}</h2>
          <div 
            :class="[
              'flex items-center space-x-1 px-3 py-1.5 rounded-xl text-sm font-bold border',
              stat.trend > 0 ? 'bg-green-50 text-green-600 border-green-100' : 'bg-red-50 text-red-600 border-red-100'
            ]"
          >
            <ArrowUpIcon v-if="stat.trend > 0" class="w-3.5 h-3.5" />
            <ArrowDownIcon v-else class="w-3.5 h-3.5" />
            <span>{{ Math.abs(stat.trend) }}%</span>
          </div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-10">
      <!-- Personnel Growth Chart -->
      <div class="lg:col-span-2 card p-10 bg-white border border-gray-100 rounded-[3rem] shadow-sm relative group overflow-hidden">
        <div class="flex items-center justify-between mb-12">
            <div>
                <h3 class="text-lg font-bold text-gray-900 tracking-tight">Personnel Growth</h3>
                <p class="text-sm text-gray-400 font-medium">Headcount trajectory over the last 8 months</p>
            </div>
            <div class="flex items-center space-x-6">
                <div class="flex items-center space-x-2">
                    <div class="w-3 h-3 rounded-full bg-primary shadow-sm shadow-primary/20"></div>
                    <span class="text-sm font-bold text-gray-600">Actual hiring</span>
                </div>
                <div class="flex items-center space-x-2">
                    <div class="w-3 h-3 rounded-full bg-gray-200"></div>
                    <span class="text-sm font-bold text-gray-400">Projected</span>
                </div>
            </div>
        </div>
        
        <!-- Premium Chart Visualization -->
        <div class="h-80 w-full flex items-end space-x-3 px-2 pb-10 border-b border-gray-50 relative">
            <!-- Grid Lines -->
            <div class="absolute inset-x-0 bottom-10 top-0 flex flex-col justify-between opacity-5 pointer-events-none">
                <div v-for="i in 5" :key="i" class="w-full h-px bg-gray-900"></div>
            </div>
            
            <div v-for="(v, i) in growthData" :key="i" class="flex-1 group/bar relative">
                <div 
                  class="bg-gray-100 hover:bg-primary transition-all duration-500 rounded-2xl w-full relative group-hover/bar:shadow-2xl group-hover/bar:shadow-primary/20"
                  :style="{ height: `${v}%` }"
                >
                    <div class="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs font-bold py-1.5 px-3 rounded-lg opacity-0 group-hover/bar:opacity-100 transition-all transform group-hover/bar:-translate-y-2 pointer-events-none">
                        {{ Math.round(v * 15) }}
                    </div>
                </div>
                <span class="absolute -bottom-10 left-1/2 -translate-x-1/2 text-sm font-bold text-gray-400 group-hover/bar:text-primary transition-colors">
                    {{ ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'][i] }}
                </span>
            </div>
        </div>
      </div>

      <!-- Staff Distribution -->
      <div class="card p-10 bg-white border border-gray-100 rounded-[3rem] shadow-sm">
        <h3 class="text-lg font-bold text-gray-900 tracking-tight mb-2">Staff Distribution</h3>
        <p class="text-sm text-gray-400 font-medium mb-12">Breakdown by core departments</p>
        
        <div class="space-y-10">
            <div v-for="dept in deptDistribution" :key="dept.name" class="space-y-3 group cursor-pointer">
                <div class="flex items-center justify-between">
                    <span class="text-sm font-bold text-gray-700 group-hover:text-primary transition-colors">{{ dept.name }}</span>
                    <span class="text-sm font-black text-gray-900">{{ dept.count }} <span class="text-gray-400 font-medium ml-1">({{ dept.percent }}%)</span></span>
                </div>
                <div class="h-2.5 w-full bg-gray-50 rounded-full overflow-hidden border border-gray-100/50">
                    <div class="h-full bg-gray-200 group-hover:bg-primary transition-all duration-700 ease-out rounded-full" :style="{ width: dept.percent + '%' }"></div>
                </div>
            </div>
        </div>
      </div>
    </div>

    <!-- High Impact Talent -->
     <div class="card border border-gray-100 rounded-[3rem] bg-white overflow-hidden shadow-sm">
        <div class="p-10 border-b border-gray-50 bg-gray-50/10 flex items-center justify-between">
            <div>
                <h3 class="text-lg font-bold text-gray-900 tracking-tight">High Impact Talent</h3>
                <p class="text-sm text-gray-400 font-medium mt-0.5">Employees within the top 5% of performance metrics.</p>
            </div>
            <button class="text-sm font-bold text-primary hover:underline">View Talent Cloud</button>
        </div>
        <div class="divide-y divide-gray-50">
            <div v-for="i in 4" :key="i" class="flex items-center justify-between p-10 hover:bg-gray-50/50 transition-all group">
                <div class="flex items-center space-x-6">
                    <div class="w-14 h-14 rounded-2xl bg-primary-light/10 font-black flex items-center justify-center text-primary text-base border border-primary-light/20 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                        {{ ['KO', 'JA', 'ST', 'ML'][i-1] }}
                    </div>
                    <div>
                        <p class="text-base font-bold text-gray-900 tracking-tight">{{ ['Kola Olumide', 'Jane Adebayo', 'Samuel Tobi', 'Mary Lawson'][i-1] }}</p>
                        <p class="text-sm text-gray-400 font-semibold mt-0.5">Engineering • Senior Technical Lead</p>
                    </div>
                </div>
                <div class="flex items-center space-x-12">
                    <div class="text-center w-24">
                        <p class="text-base font-black text-gray-900 tracking-tight">4.9/5.0</p>
                        <p class="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Perf score</p>
                    </div>
                    <div class="text-center w-24">
                        <p class="text-base font-black text-gray-900 tracking-tight">98.5%</p>
                        <p class="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Attendance</p>
                    </div>
                    <button class="px-6 py-2.5 bg-white border border-gray-100 text-sm font-bold text-gray-600 rounded-xl hover:bg-primary hover:text-white hover:border-primary transition-all shadow-sm">
                        View Analytics
                    </button>
                </div>
            </div>
        </div>
     </div>
  </div>
</template>

<script setup>
import { 
    DownloadIcon, 
    ArrowUpIcon, 
    ArrowDownIcon,
    ArrowRightIcon
} from 'lucide-vue-next'

const summaryStats = [
    { label: 'Total Headcount', value: '1,248', trend: 4.2 },
    { label: 'Talent Retention', value: '92.4%', trend: 1.1 },
    { label: 'Avg. Performance', value: '4.2/5.0', trend: -0.5 },
    { label: 'Acquisition Cost', value: '₦185k', trend: 8.5 },
]

const growthData = [30, 45, 40, 55, 70, 65, 80, 95]
const deptDistribution = [
    { name: 'Engineering & Tech', count: 450, percent: 36 },
    { name: 'Operations & Logistics', count: 320, percent: 25 },
    { name: 'Sales & Marketing', count: 210, percent: 17 },
    { name: 'People & Culture', count: 95, percent: 8 },
    { name: 'Finance & Accounts', count: 85, percent: 7 },
]
</script>
