<template>
  <div class="card p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
    <div class="flex items-center space-x-6">
      <div class="w-24 h-24 rounded-full bg-neutral-100 flex items-center justify-center text-2xl font-bold text-neutral-900 border-4 border-white  overflow-hidden">
        <img v-if="employee.profilePhoto" :src="employee.profilePhoto" class="w-full h-full object-cover" />
        <span v-else>{{ employee.firstName[0] }}{{ employee.lastName[0] }}</span>
      </div>
      <div>
        <div class="flex items-center space-x-3">
          <h1 class="text-2xl font-bold">{{ employee.firstName }} {{ employee.lastName }}</h1>
          <span class="px-2 py-0.5 bg-black text-white text-sm font-bold rounded uppercase tracking-wider">
            {{ employee.employmentStatus }}
          </span>
        </div>
        <p class="text-neutral-500 font-medium mt-1">{{ employee.jobTitle }} • {{ employee.employeeNumber }}</p>
        <div class="flex items-center space-x-4 mt-3 text-sm text-neutral-900">
          <div class="flex items-center space-x-1">
            <MailIcon class="w-3 h-3" />
            <span>{{ employee.workEmail || employee.personalEmail }}</span>
          </div>
          <div class="flex items-center space-x-1">
            <PhoneIcon class="w-3 h-3" />
            <span>{{ employee.phone }}</span>
          </div>
        </div>
      </div>
    </div>
    <div class="flex items-center space-x-3">
      <button class="btn-secondary text-sm">Edit Profile</button>
      <button class="btn-primary text-sm">Actions</button>
    </div>
  </div>
</template>

<script setup>
import { MailIcon, PhoneIcon } from 'lucide-vue-next'
defineProps(['employee'])
</script>
