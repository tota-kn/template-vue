<script setup lang="ts">
import AppLink from './AppLink.vue'
</script>

<template>
  <header class="bg-slate-700 p-4 shadow-md">
    <nav class="max-w-screen-xl mx-auto flex gap-8">
      <AppLink to="/" variant="header">Home</AppLink>
      <AppLink to="/about" variant="header">About</AppLink>
    </nav>
  </header>
</template>
