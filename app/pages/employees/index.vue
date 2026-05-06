<template>
  <div class="space-y-10 font-sans">
    <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
      <div>
        <h1 class="text-3xl font-bold text-gray-900 tracking-tight">Employees</h1>
        <p class="text-base text-gray-500 mt-1 font-medium">Manage company staff and organizational hierarchy</p>
      </div>
      <div class="flex items-center flex-wrap gap-3">
        <button @click="handleExport" class="px-6 py-3.5 bg-white border border-gray-100 text-sm font-bold text-gray-500 rounded-2xl hover:bg-gray-50 transition-all flex items-center space-x-2">
          <DownloadIcon class="w-4 h-4" />
          <span>Export CSV</span>
        </button>
        <button @click="showImportModal = true" class="px-6 py-3.5 bg-white border border-gray-100 text-sm font-bold text-gray-500 rounded-2xl hover:bg-gray-50 transition-all flex items-center space-x-2">
          <UploadIcon class="w-4 h-4" />
          <span>Import CSV</span>
        </button>
        <UiBaseButton @click="showAddDrawer = true">
          <PlusIcon class="w-4 h-4 mr-2" />
          <span>Add Employee</span>
        </UiBaseButton>
      </div>
    </div>

    <!-- Filters -->
    <div class="p-6 lg:p-8 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-6 border border-gray-100 rounded-[2.5rem] bg-white">
      <div class="flex-1 relative group">
        <SearchIcon class="w-5 h-5 text-gray-300 absolute left-6 top-1/2 -translate-y-1/2 group-focus-within:text-primary transition-colors" />
        <input 
          type="text" 
          placeholder="Search by name, ID or department..." 
          class="w-full pl-14 pr-6 py-4 bg-gray-50/50 border border-transparent focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary-light/10 rounded-2xl transition-all duration-300 text-sm font-semibold outline-none" 
          v-model="search"
        >
      </div>
      <div class="flex items-center gap-4">
        <select class="px-6 py-4 bg-white border border-gray-100 focus:border-primary rounded-2xl transition-all duration-300 text-sm font-bold outline-none cursor-pointer">
          <option>All departments</option>
        </select>
        <select class="px-6 py-4 bg-white border border-gray-100 focus:border-primary rounded-2xl transition-all duration-300 text-sm font-bold outline-none cursor-pointer">
          <option>All statuses</option>
        </select>
      </div>
    </div>

    <!-- Employee Table -->
    <div class="border border-gray-100 rounded-[2.5rem] bg-white overflow-hidden">
      <AppTable 
        :items="employees" 
        :columns="columns" 
        :total="employees.length"
        :loading="loading"
      >
        <template #col-name="{ item }">
          <div class="flex items-center space-x-4 py-3">
            <div class="w-14 h-14 rounded-2xl bg-primary-light/10 flex items-center justify-center font-bold text-primary border border-primary-light/20 overflow-hidden text-base">
              <img v-if="item.avatar" :src="item.avatar" class="w-full h-full object-cover" />
              <span v-else>{{ item.firstName?.[0] || '' }}{{ item.lastName?.[0] || '' }}</span>
            </div>
            <div>
              <p class="text-base font-bold text-gray-900 tracking-tight">{{ item.firstName }} {{ item.lastName }}</p>
              <p class="text-sm text-gray-400 font-semibold tracking-tight">{{ item.workEmail || item.personalEmail || 'No email' }}</p>
            </div>
          </div>
        </template>

        <template #col-status="{ item }">
          <div class="flex items-center">
             <div 
              class="px-4 py-1.5 rounded-full text-sm font-bold border"
              :class="{
                'bg-primary-light/10 text-primary border-primary-light/20': item.employmentStatus === 'ACTIVE',
                'bg-amber-50 text-amber-600 border-amber-100': item.employmentStatus === 'ON_LEAVE',
                'bg-gray-50 text-gray-400 border-gray-100': item.employmentStatus === 'TERMINATED'
              }"
            >
              {{ (item.employmentStatus || 'Active').toLowerCase().replace('_', ' ') }}
            </div>
          </div>
        </template>

        <template #actions="{ item }">
          <div class="flex items-center justify-end space-x-2">
            <button @click="navigateTo(`/employees/${item.id}`)" class="px-5 py-2.5 hover:bg-primary-light/5 rounded-xl text-sm font-bold tracking-tight text-primary transition-all">
              View Profile
            </button>
            <button @click="confirmDelete(item)" class="p-2.5 text-gray-300 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all">
              <TrashIcon class="w-5 h-5" />
            </button>
          </div>
        </template>
      </AppTable>
    </div>

    <!-- Add Employee Drawer -->
    <UiSideDrawer
      :is-open="showAddDrawer"
      title="Add New Employee"
      subtitle="Register a new staff member into the system"
      @close="showAddDrawer = false"
    >
      <FormsEmployeeForm 
        :loading="creating"
        @submit="handleCreate"
        @cancel="showAddDrawer = false"
      />
    </UiSideDrawer>

    <!-- CSV Import Modal -->
    <UiCsvImportModal
      ref="importModalRef"
      :is-open="showImportModal"
      title="Import employees"
      subtitle="Upload a CSV file to bulk import records"
      :columns="employeeColumns"
      template-filename="employees"
      @close="showImportModal = false"
      @import="handleImport"
    />
  </div>
</template>

<script setup>
import { PlusIcon, DownloadIcon, UploadIcon, SearchIcon, TrashIcon } from 'lucide-vue-next'
import AppTable from '~/components/app/AppTable.vue'
import { employeeColumns } from '@/composables/core/csvColumnDefinitions'
import { useEmployees } from '@/composables/modules/employee/useEmployees'

const uiStore = useUiStore()
const { exportToCsv } = useCsvManager()
const { 
    loading, 
    creating, 
    employees, 
    fetchEmployees, 
    bulkImportEmployees, 
    exportEmployees 
} = useEmployees()

const search = ref('')
const showImportModal = ref(false)
const showAddDrawer = ref(false)

const columns = [
  { key: 'name', label: 'Employee name' },
  { key: 'employeeNumber', label: 'ID number' },
  { key: 'jobTitle', label: 'Job position' },
  { key: 'employmentType', label: 'Employment type' },
  { key: 'hireDate', label: 'Hire date' },
  { key: 'status', label: 'Status' },
]

const handleCreate = async (formData) => {
  try {
    await createEmployee(formData)
    uiStore.showToast("Great news! You've successfully registered a new employee to the Capital Field team.", 'success', 'Employee Created')
    showAddDrawer.value = false
    await fetchEmployees()
  } catch (err) {
    const msg = err?.response?.data?.message || "We encountered an issue while trying to create the employee record. Please review the details and try again."
    uiStore.showToast(msg, 'error', 'Creation Failed')
  }
}

const handleExport = async () => {
  try {
    const data = await exportEmployees()
    exportToCsv(data, employeeColumns, 'employees_export')
    uiStore.showToast('Your employee records have been successfully exported and are ready for download.', 'success', 'Export Complete')
  } catch (err) {
    uiStore.showToast("We couldn't generate the export file at this moment. Please try again later.", 'error', 'Export Failed')
  }
}

const handleImport = async (records) => {
  try {
    const result = await bulkImportEmployees(records)
    uiStore.showToast(`Bulk import finished successfully. ${result.created} new records added and ${result.skipped} were skipped.`, 'success', 'Import Success')
    showImportModal.value = false
    await fetchEmployees()
  } catch (err) {
    const msg = err?.response?.data?.message || "There was an error processing the CSV file. Please ensure it follows the required format and try again."
    uiStore.showToast(msg, 'error', 'Import Failed')
  }
}

const confirmDelete = (item) => {
  uiStore.showConfirm({
    title: 'Archive Employee?',
    message: `You are about to archive ${item.firstName} ${item.lastName}. This action will remove them from the active directory. Are you sure you want to proceed?`,
    confirmText: 'Archive Record',
    cancelText: 'Keep Active',
    type: 'warning',
    onConfirm: async () => {
        try {
            await useEmployees().deleteEmployee(item.id)
            uiStore.showToast(`${item.firstName}'s record has been successfully archived.`, 'success', 'Record Archived')
            await fetchEmployees()
        } catch (err) {
            uiStore.showToast("We couldn't archive the record right now. Please check your permissions and try again.", 'error', 'Archive Failed')
        }
    }
  })
}

onMounted(() => {
  fetchEmployees()
})
</script>
