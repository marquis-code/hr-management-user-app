<template>
  <section class="card p-8">
    <h3 class="text-sm font-bold uppercase tracking-widest text-neutral-900 border-b border-neutral-50 pb-2 mb-6">Personal Details</h3>
    <div class="grid grid-cols-2 gap-y-6 gap-x-12">
      <div>
        <p class="text-sm uppercase font-bold text-neutral-900 tracking-tighter">Full Name</p>
        <p class="text-sm font-medium mt-1">{{ employee.firstName }} {{ employee.lastName }}</p>
      </div>
      <div>
        <p class="text-sm uppercase font-bold text-neutral-900 tracking-tighter">Date of Birth</p>
        <p class="text-sm font-medium mt-1">{{ new Date(employee.dateOfBirth).toLocaleDateString() }}</p>
      </div>
      <div>
        <p class="text-sm uppercase font-bold text-neutral-900 tracking-tighter">Gender</p>
        <p class="text-sm font-medium mt-1 capitalize">{{ employee.gender }}</p>
      </div>
      <div>
        <p class="text-sm uppercase font-bold text-neutral-900 tracking-tighter">Nationality</p>
        <p class="text-sm font-medium mt-1">{{ employee.nationality }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps(['employee'])
</script>
