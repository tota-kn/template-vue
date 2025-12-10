<script setup lang="ts">
interface Props {
  to: string
  variant?: 'primary' | 'header'
}

withDefaults(defineProps<Props>(), {
  variant: 'primary'
})
</script>

<template>
  <RouterLink
    :to="to"
    :class="[
      'no-underline font-medium transition-colors',
      variant === 'header'
        ? 'text-white hover:text-emerald-400 [&.router-link-active]:text-emerald-400'
        : 'text-emerald-500 hover:underline'
    ]"
  >
    <slot />
  </RouterLink>
</template>
