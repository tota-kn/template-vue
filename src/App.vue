<script setup lang="ts">
import AppHeader from './components/AppHeader.vue'
</script>

<template>
  <div id="app" class="min-h-screen">
    <AppHeader />
    <main class="max-w-screen-xl mx-auto">
      <RouterView />
    </main>
  </div>
</template>
