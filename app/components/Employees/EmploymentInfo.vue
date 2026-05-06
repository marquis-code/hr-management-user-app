<template>
  <section class="card p-8">
    <h3 class="text-sm font-bold uppercase tracking-widest text-neutral-900 border-b border-neutral-50 pb-2 mb-6">Employment Info</h3>
    <div class="grid grid-cols-2 gap-y-6 gap-x-12">
      <div>
        <p class="text-sm uppercase font-bold text-neutral-900 tracking-tighter">Employment Type</p>
        <p class="text-sm font-medium mt-1">{{ employee.employmentType }}</p>
      </div>
      <div>
        <p class="text-sm uppercase font-bold text-neutral-900 tracking-tighter">Hire Date</p>
        <p class="text-sm font-medium mt-1">{{ new Date(employee.hireDate).toLocaleDateString() }}</p>
      </div>
      <div>
        <p class="text-sm uppercase font-bold text-neutral-900 tracking-tighter">Location</p>
        <p class="text-sm font-medium mt-1">{{ employee.workLocation }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps(['employee'])
</script>
