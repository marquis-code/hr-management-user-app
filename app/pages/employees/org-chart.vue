<template>
  <div class="space-y-8 h-[calc(100vh-140px)] flex flex-col">
    <div class="flex items-center justify-between flex-shrink-0">
      <div>
        <h1 class="text-2xl font-bold">Organizational Chart</h1>
        <p class="text-sm text-neutral-500 mt-1">Visual map of our company structure and reporting hierarchy</p>
      </div>
      <div class="flex items-center space-x-3">
        <button @click="fitView" class="btn-secondary text-sm">Reset View</button>
        <button class="btn-primary text-sm">Export PDF</button>
      </div>
    </div>

    <div class="flex-1 card overflow-hidden relative bg-neutral-50">
      <VueFlow
        v-model="elements"
        :default-viewport="{ zoom: 0.8 }"
        :min-zoom="0.2"
        :max-zoom="4"
        class="org-chart-flow"
      >
        <Background pattern-color="#E5E5E5" :gap="20" />
        <Controls />
        
        <template #node-custom="{ data }">
          <div class="card p-4 min-w-[200px] border-2 group hover:border-black transition-all">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-full bg-neutral-900 text-white flex items-center justify-center font-bold text-sm">
                {{ data.initials }}
              </div>
              <div class="overflow-hidden">
                <p class="text-sm font-bold truncate">{{ data.label }}</p>
                <p class="text-sm text-neutral-500 uppercase font-medium truncate">{{ data.jobTitle }}</p>
              </div>
            </div>
            <div class="mt-4 pt-3 border-t border-neutral-50 hidden group-hover:block transition-all">
               <button class="text-sm font-bold uppercase tracking-widest text-neutral-900 hover:text-black">View Employee</button>
            </div>
          </div>
        </template>
      </VueFlow>
    </div>
  </div>
</template>

<script setup>
import { VueFlow, useVueFlow } from '@vue-flow/core'
import { Background } from '@vue-flow/background'
import { Controls } from '@vue-flow/controls'
import '@vue-flow/core/dist/style.css'
import '@vue-flow/core/dist/theme-default.css'

const { fitView } = useVueFlow()

const elements = ref([
  { id: '1', type: 'custom', label: 'David Anderson', data: { label: 'David Anderson', jobTitle: 'Chief Executive Officer', initials: 'DA' }, position: { x: 400, y: 0 } },
  { id: '2', type: 'custom', label: 'Sarah Williams', data: { label: 'Sarah Williams', jobTitle: 'Chief Operations Officer', initials: 'SW' }, position: { x: 200, y: 150 } },
  { id: '3', type: 'custom', label: 'James Carter', data: { label: 'James Carter', jobTitle: 'Chief Technology Officer', initials: 'JC' }, position: { x: 600, y: 150 } },
  { id: '4', type: 'custom', label: 'Emma Davis', data: { label: 'Emma Davis', jobTitle: 'VP People & Culture', initials: 'ED' }, position: { x: 0, y: 300 } },
  { id: '5', type: 'custom', label: 'Michael Chen', data: { label: 'Michael Chen', jobTitle: 'Engineering Manager', initials: 'MC' }, position: { x: 600, y: 300 } },
  
  // Edges
  { id: 'e1-2', source: '1', target: '2', animated: false, style: { stroke: '#000' } },
  { id: 'e1-3', source: '1', target: '3', animated: false, style: { stroke: '#000' } },
  { id: 'e2-4', source: '2', target: '4', animated: false, style: { stroke: '#000' } },
  { id: 'e3-5', source: '3', target: '5', animated: false, style: { stroke: '#000' } },
])
</script>

<style>
.org-chart-flow {
  cursor: grab;
}
.org-chart-flow:active {
  cursor: grabbing;
}
</style>
