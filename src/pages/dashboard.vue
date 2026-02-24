<script setup lang="ts">
import DashboardMenu from '@/components/Dashboard/Menu.vue'
</script>
<template>
  <h1>Bienvenue sur le tableau de bord</h1>

  <div class="mt-4 bg-zinc-100 rounded-xl p-8">
    <div class="flex gap-8">
      <DashboardMenu />
      <div>
        <router-view></router-view>
      </div>
    </div>
  </div>
</template>
