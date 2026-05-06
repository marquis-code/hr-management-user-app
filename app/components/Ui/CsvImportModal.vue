<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div v-if="isOpen" class="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
        <div class="bg-white border border-gray-300 rounded-3xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden">
          
          <!-- Header -->
          <div class="flex items-center justify-between p-6 border-b border-gray-300">
            <div>
              <h3 class="text-xl font-black text-black tracking-tight">{{ title }}</h3>
              <p class="text-sm text-gray-400 mt-1">{{ subtitle }}</p>
            </div>
            <button @click="close" class="p-2 hover:bg-gray-50 rounded-xl transition-colors">
              <XIcon class="w-5 h-5 text-gray-400" />
            </button>
          </div>

          <!-- Body -->
          <div class="flex-1 overflow-y-auto p-6 space-y-6">
            
            <!-- Step 1: Download Template & Upload -->
            <div v-if="step === 'upload'" class="space-y-6">
              <div class="bg-white border border-gray-300 rounded-2xl p-6 space-y-4">
                <div class="flex items-start gap-4">
                  <div class="w-10 h-10 bg-white border border-gray-300 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FileDownIcon class="w-5 h-5 text-black" />
                  </div>
                  <div class="flex-1">
                    <h4 class="text-sm font-bold text-black">Step 1: Download Template</h4>
                    <p class="text-sm text-gray-400 mt-1">Download the CSV template, fill in your data, then upload it below.</p>
                    <button 
                      @click="handleDownloadTemplate" 
                      class="mt-3 px-5 py-2 bg-black text-white text-sm font-bold rounded-xl hover:bg-gray-800 transition-colors"
                    >
                      Download Template
                    </button>
                  </div>
                </div>
              </div>

              <div 
                class="border-2 border-dashed border-gray-400 rounded-2xl p-10 text-center hover:border-black transition-colors cursor-pointer"
                @click="triggerFileInput"
                @dragover.prevent="isDragging = true"
                @dragleave.prevent="isDragging = false"
                @drop.prevent="handleDrop"
                :class="{ 'border-black bg-gray-50': isDragging }"
              >
                <UploadCloudIcon class="w-10 h-10 text-gray-300 mx-auto mb-4" />
                <p class="text-sm font-bold text-black">Step 2: Upload CSV File</p>
                <p class="text-sm text-gray-400 mt-1">Drag and drop your file here, or click to browse</p>
                <p v-if="selectedFile" class="text-sm font-bold text-black mt-3 flex items-center justify-center gap-2">
                  <FileIcon class="w-4 h-4" />
                  {{ selectedFile.name }}
                </p>
                <input ref="fileInput" type="file" accept=".csv" @change="handleFileSelect" class="hidden" />
              </div>
            </div>

            <!-- Step 2: Preview & Validation -->
            <div v-if="step === 'preview'" class="space-y-6">
              <!-- Validation Summary -->
              <div v-if="errors.length > 0" class="bg-red-50 border border-red-100 rounded-2xl p-5 space-y-3">
                <div class="flex items-center gap-2">
                  <AlertCircleIcon class="w-5 h-5 text-red-500" />
                  <h4 class="text-sm font-bold text-red-700">{{ errors.length }} validation error(s) found</h4>
                </div>
                <div class="max-h-32 overflow-y-auto space-y-1">
                  <p v-for="(err, i) in errors.slice(0, 10)" :key="i" class="text-sm text-red-600">
                    Row {{ err.row }}: {{ err.column }} — {{ err.message }}
                  </p>
                  <p v-if="errors.length > 10" class="text-sm text-red-400 font-bold">
                    ...and {{ errors.length - 10 }} more errors
                  </p>
                </div>
              </div>

              <div v-else class="bg-green-50 border border-green-400 rounded-2xl p-5 flex items-center gap-3">
                <CheckCircleIcon class="w-5 h-5 text-green-500" />
                <div>
                  <h4 class="text-sm font-bold text-green-700">All records valid</h4>
                  <p class="text-sm text-green-600">{{ rows.length }} record(s) ready for import</p>
                </div>
              </div>

              <!-- Data Preview Table -->
              <div class="border border-gray-300 rounded-2xl overflow-hidden">
                <div class="overflow-x-auto">
                  <table class="w-full text-sm">
                    <thead>
                      <tr class="bg-gray-50 border-b border-gray-300">
                        <th class="px-4 py-3 text-left text-sm font-black uppercase tracking-widest text-gray-400">#</th>
                        <th 
                          v-for="col in columns" 
                          :key="col.key" 
                          class="px-4 py-3 text-left text-sm font-black uppercase tracking-widest text-gray-400 whitespace-nowrap"
                        >
                          {{ col.label }}
                          <span v-if="col.required" class="text-red-400">*</span>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr 
                        v-for="(row, idx) in rows.slice(0, 20)" 
                        :key="idx" 
                        class="border-b border-gray-50 hover:bg-gray-50/50"
                        :class="{ 'bg-red-50/30': hasRowError(idx) }"
                      >
                        <td class="px-4 py-3 text-gray-400 font-mono">{{ idx + 1 }}</td>
                        <td 
                          v-for="col in columns" 
                          :key="col.key" 
                          class="px-4 py-3 whitespace-nowrap max-w-[200px] truncate"
                          :class="{ 'text-red-600': hasCellError(idx, col.label) }"
                        >
                          {{ row[col.key] || '—' }}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div v-if="rows.length > 20" class="bg-gray-50 px-4 py-3 text-sm text-gray-400 text-center border-t border-gray-100">
                  Showing 20 of {{ rows.length }} records
                </div>
              </div>
            </div>
          </div>

          <!-- Footer -->
          <div class="flex items-center justify-between p-6 border-t border-gray-300 bg-white">
            <button 
              v-if="step === 'preview'" 
              @click="goBack" 
              class="px-5 py-2.5 text-sm font-bold text-gray-500 hover:text-black transition-colors"
            >
              Back
            </button>
            <div v-else></div>

            <div class="flex items-center gap-3">
              <button @click="close" class="px-5 py-2.5 text-sm font-bold text-gray-500 border border-gray-300 rounded-xl hover:border-black transition-colors">
                Cancel
              </button>
              <button 
                v-if="step === 'upload'" 
                @click="processFile" 
                :disabled="!selectedFile || parsing"
                class="px-6 py-2.5 bg-black text-white text-sm font-bold rounded-xl hover:bg-gray-800 transition-colors disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <Loader2Icon v-if="parsing" class="w-4 h-4 animate-spin" />
                <span>Validate Data</span>
              </button>
              <button 
                v-if="step === 'preview'" 
                @click="handleImport" 
                :disabled="errors.length > 0 || importing"
                class="px-6 py-2.5 bg-black text-white text-sm font-bold rounded-xl hover:bg-gray-800 transition-colors disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <Loader2Icon v-if="importing" class="w-4 h-4 animate-spin" />
                <span>Import {{ rows.length }} Records</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { 
  XIcon, FileDownIcon, UploadCloudIcon, FileIcon, 
  AlertCircleIcon, CheckCircleIcon, Loader2Icon 
} from 'lucide-vue-next'
import type { CsvColumn, CsvValidationError } from '@/composables/core/useCsvManager'

const props = defineProps<{
  isOpen: boolean
  title: string
  subtitle?: string
  columns: CsvColumn[]
  templateFilename: string
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'import', data: Record<string, any>[]): void
}>()

const csvManager = useCsvManager()

const step = ref<'upload' | 'preview'>('upload')
const selectedFile = ref<File | null>(null)
const fileInput = ref<HTMLInputElement | null>(null)
const isDragging = ref(false)
const parsing = ref(false)
const importing = ref(false)
const rows = ref<Record<string, any>[]>([])
const errors = ref<CsvValidationError[]>([])

const close = () => {
  step.value = 'upload'
  selectedFile.value = null
  rows.value = []
  errors.value = []
  csvManager.reset()
  emit('close')
}

const goBack = () => {
  step.value = 'upload'
  rows.value = []
  errors.value = []
}

const triggerFileInput = () => fileInput.value?.click()

const handleFileSelect = (event: Event) => {
  const target = event.target as HTMLInputElement
  if (target.files?.[0]) selectedFile.value = target.files[0]
}

const handleDrop = (event: DragEvent) => {
  isDragging.value = false
  const file = event.dataTransfer?.files?.[0]
  if (file && file.name.endsWith('.csv')) selectedFile.value = file
}

const handleDownloadTemplate = () => {
  csvManager.downloadTemplate(props.columns, props.templateFilename)
}

const processFile = async () => {
  if (!selectedFile.value) return
  parsing.value = true
  try {
    const data = await csvManager.parseFile(selectedFile.value, props.columns)
    rows.value = data
    csvManager.validate(data, props.columns)
    errors.value = csvManager.validationErrors.value
    step.value = 'preview'
  } catch (err: any) {
    const uiStore = useUiStore()
    uiStore.showToast(err.message || 'Failed to parse CSV file', 'error')
  } finally {
    parsing.value = false
  }
}

const hasRowError = (rowIndex: number) => {
  return errors.value.some(e => e.row === rowIndex + 2)
}

const hasCellError = (rowIndex: number, columnLabel: string) => {
  return errors.value.some(e => e.row === rowIndex + 2 && e.column === columnLabel)
}

const handleImport = () => {
  importing.value = true
  emit('import', rows.value)
}

const stopImporting = () => { importing.value = false }
defineExpose({ stopImporting, close })
</script>
