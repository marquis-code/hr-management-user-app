<template>
  <div class="overflow-hidden bg-white">
    <div class="overflow-x-auto">
      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="bg-gray-50/50 border-b border-gray-100">
            <th 
              v-for="col in columns" 
              :key="col.key"
              class="px-8 py-5 text-sm font-bold text-gray-500 cursor-pointer hover:bg-gray-100 transition-colors"
                @click="$emit('sort', col.key)"
            >
              <div class="flex items-center space-x-2">
                <span>{{ col.label }}</span>
                <ChevronDownIcon v-if="sortBy === col.key && sortOrder === 'DESC'" class="w-3.5 h-3.5 text-primary" />
                <ChevronUpIcon v-if="sortBy === col.key && sortOrder === 'ASC'" class="w-3.5 h-3.5 text-primary" />
              </div>
            </th>
            <th class="px-8 py-5 text-sm font-bold text-gray-500 text-right">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-50">
          <tr v-if="loading" v-for="i in 5" :key="i" class="animate-pulse">
            <td v-for="c in columns.length + 1" :key="c" class="px-6 py-5">
              <div class="h-4 bg-neutral-100 rounded w-full"></div>
            </td>
          </tr>
          <tr v-else-if="items.length === 0">
            <td :colspan="columns.length + 1" class="px-8 py-20 text-center text-gray-400 font-medium">
              <div class="flex flex-col items-center justify-center space-y-4">
                <div class="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center">
                   <UsersIcon class="w-8 h-8 opacity-20" />
                </div>
                <span>No records found in this view.</span>
              </div>
            </td>
          </tr>
          <tr v-for="item in items" :key="item.id" class="hover:bg-primary-light/5 transition-colors group">
            <td v-for="col in columns" :key="col.key" class="px-8 py-5 whitespace-nowrap">
              <slot :name="`col-${col.key}`" :item="item">
                <span class="text-sm font-semibold text-gray-700 tracking-tight">{{ item[col.key] }}</span>
              </slot>
            </td>
            <td class="px-8 py-5 text-right whitespace-nowrap">
              <slot name="actions" :item="item">
                <button class="text-gray-300 hover:text-primary transition-colors p-2 rounded-xl hover:bg-primary-light/10">
                  <MoreHorizontalIcon class="w-5 h-5" />
                </button>
              </slot>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination -->
    <div class="p-8 border-t border-gray-100 flex items-center justify-between bg-white">
      <div class="text-sm font-bold text-gray-400">
        Showing <span class="text-gray-900">{{ from }}</span> to <span class="text-gray-900">{{ to }}</span> of <span class="text-gray-900">{{ total }}</span> results
      </div>
      <div class="flex items-center space-x-3">
        <button 
          class="px-5 py-2.5 bg-white border border-gray-100 text-sm font-bold text-gray-500 rounded-xl hover:border-primary hover:text-primary transition-all disabled:opacity-30 disabled:cursor-not-allowed" 
          :disabled="page <= 1"
          @click="$emit('update:page', page - 1)"
        >
          Previous
        </button>
        <button 
          class="px-5 py-2.5 bg-white border border-gray-100 text-sm font-bold text-gray-500 rounded-xl hover:border-primary hover:text-primary transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          :disabled="page >= Math.ceil(total / limit)"
          @click="$emit('update:page', page + 1)"
        >
          Next
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ChevronDownIcon, ChevronUpIcon, MoreHorizontalIcon, UsersIcon } from 'lucide-vue-next'

const props = defineProps({
  items: { type: Array, required: true },
  columns: { type: Array, required: true },
  loading: { type: Boolean, default: false },
  total: { type: Number, default: 0 },
  page: { type: Number, default: 1 },
  limit: { type: Number, default: 20 },
  sortBy: { type: String, default: '' },
  sortOrder: { type: String, default: 'DESC' }
})

const defineEmits = ['sort', 'update:page']

const from = computed(() => (props.page - 1) * props.limit + 1)
const to = computed(() => Math.min(props.page * props.limit, props.total))
</script>
