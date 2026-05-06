<template>
  <div class="space-y-8">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-black tracking-tight">Data Management</h1>
        <p class="text-sm text-neutral-500 mt-1 font-medium">Bulk manage organizational records via CSV import and export</p>
      </div>
    </div>

    <!-- Management Sections -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
      <div v-for="section in managementSections" :key="section.id" class="card p-10 space-y-8 border border-gray-100 rounded-[2.5rem] bg-white hover:border-primary/30 transition-all duration-500 shadow-sm hover:shadow-xl">
        <div class="flex items-center justify-between">
          <div class="flex items-center space-x-5">
            <div class="p-4 bg-gray-50 rounded-2xl text-primary border border-gray-100">
              <component :is="section.icon" class="w-7 h-7" />
            </div>
            <div>
              <h3 class="text-xl font-bold text-gray-900 tracking-tight">{{ section.title }}</h3>
              <p class="text-base text-gray-500 font-medium tracking-tight">{{ section.description }}</p>
            </div>
          </div>
        </div>

        <div class="flex flex-col sm:flex-row items-center gap-4">
          <button 
            @click="openCreate(section)"
            class="w-full sm:flex-1 px-6 py-4 bg-gray-900 text-white text-base font-bold rounded-2xl hover:bg-black transition-all flex items-center justify-center space-x-2"
          >
            <PlusIcon class="w-4 h-4" />
            <span>Create record</span>
          </button>
          <button 
            @click="openImport(section)"
            class="w-full sm:flex-1 px-6 py-4 bg-white border border-gray-100 text-base font-bold text-gray-600 rounded-2xl hover:bg-gray-50 transition-all flex items-center justify-center space-x-2"
          >
            <UploadIcon class="w-4 h-4" />
            <span>Import CSV</span>
          </button>
          <button 
            @click="handleExport(section)"
            class="w-full sm:w-auto p-4 bg-white border border-gray-100 text-gray-400 rounded-2xl hover:bg-gray-50 hover:text-primary transition-all flex items-center justify-center"
            title="Export to CSV"
          >
            <DownloadIcon class="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>

    <!-- Create Item Drawer -->
    <UiSideDrawer
      :is-open="showCreateDrawer"
      :title="`Create ${activeSection?.title.slice(0, -1) || 'Item'}`"
      :subtitle="`Enter details for the new ${activeSection?.id.slice(0, -1)} record`"
      @close="showCreateDrawer = false"
    >
      <FormsDataManagementForm 
        v-if="activeSection"
        :type="activeSection.id"
        :loading="creating"
        :department-options="departments"
        @submit="handleCreate"
        @cancel="showCreateDrawer = false"
      />
    </UiSideDrawer>

    <!-- Reusable Import Modal -->
    <UiCsvImportModal
      v-if="activeSection"
      ref="importModalRef"
      :is-open="showImportModal"
      :title="`Import ${activeSection.title.toLowerCase()}`"
      :subtitle="`Bulk upload ${activeSection.title.toLowerCase()} from a CSV template`"
      :columns="activeSection.columns"
      :template-filename="activeSection.id"
      @close="showImportModal = false"
      @import="handleImport"
    />
  </div>
</template>

<script setup>
import { 
  BuildingIcon, 
  BriefcaseIcon, 
  CreditCardIcon, 
  PercentIcon, 
  UploadIcon, 
  DownloadIcon,
  PlusIcon
} from 'lucide-vue-next'
import { 
  departmentColumns, 
  positionColumns, 
  salaryGradeColumns, 
  taxBracketColumns 
} from '@/composables/core/csvColumnDefinitions'
import { useDataManagement } from '@/composables/modules/useDataManagement'
import { useEmployees } from '@/composables/modules/employee/useEmployees'

const uiStore = useUiStore()
const { exportToCsv } = useCsvManager()
const { bulkImport, exportData, createItem } = useDataManagement()
const { fetchDepartments } = useEmployees()

const showImportModal = ref(false)
const showCreateDrawer = ref(false)
const activeSection = ref(null)
const importModalRef = ref(null)
const creating = ref(false)
const departments = ref([])

const managementSections = [
  { 
    id: 'departments', 
    title: 'Departments', 
    description: 'Organizational units and cost centers',
    icon: BuildingIcon,
    columns: departmentColumns
  },
  { 
    id: 'positions', 
    title: 'Positions', 
    description: 'Job titles and role definitions',
    icon: BriefcaseIcon,
    columns: positionColumns
  },
  { 
    id: 'salary-grades', 
    title: 'Salary Grades', 
    description: 'Pay levels and compensation bands',
    icon: CreditCardIcon,
    columns: salaryGradeColumns
  },
  { 
    id: 'tax-brackets', 
    title: 'Tax Brackets', 
    description: 'Statutory tax rates and income thresholds',
    icon: PercentIcon,
    columns: taxBracketColumns
  }
]

const openImport = (section) => {
  activeSection.value = section
  showImportModal.value = true
}

const openCreate = async (section) => {
  activeSection.value = section
  if (section.id === 'positions') {
    departments.value = await fetchDepartments()
  }
  showCreateDrawer.value = true
}

const handleCreate = async (payload) => {
  if (!activeSection.value) return
  creating.value = true
  try {
    await createItem(activeSection.value.id, payload)
    uiStore.showToast(`${activeSection.value.title.slice(0, -1)} created successfully`, 'success')
    showCreateDrawer.value = false
  } catch (err) {
    uiStore.showToast(err?.response?.data?.message || 'Creation failed', 'error')
  } finally {
    creating.value = false
  }
}

const handleExport = async (section) => {
  try {
    const data = await exportData(section.id)
    exportToCsv(data, section.columns, `${section.id}_export`)
    uiStore.showToast(`${section.title} exported successfully`, 'success')
  } catch (err) {
    uiStore.showToast(`Failed to export ${section.title.toLowerCase()}`, 'error')
  }
}

const handleImport = async (records) => {
  if (!activeSection.value) return
  try {
    const result = await bulkImport(activeSection.value.id, records)
    uiStore.showToast(`Import complete: ${result.created} created, ${result.skipped} skipped`, 'success')
    showImportModal.value = false
  } catch (err) {
    uiStore.showToast(err?.response?.data?.message || 'Import failed', 'error')
    importModalRef.value?.stopImporting()
  }
}
</script>
