<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)
</script>

<template>
  <div class="home">
    <h1>ホームページ</h1>
    <p>Vue 3 + TypeScript + Vue Router のサンプルプロジェクトへようこそ!</p>

    <div class="card">
      <button type="button" @click="count++">カウント: {{ count }}</button>
    </div>

    <nav class="nav-links">
      <RouterLink to="/about">Aboutページへ</RouterLink>
    </nav>
  </div>
</template>

<style scoped>
.home {
  text-align: center;
  padding: 2rem;
}

h1 {
  color: #42b883;
  margin-bottom: 1rem;
}

.card {
  margin: 2rem 0;
}

button {
  background-color: #42b883;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.3s;
}

button:hover {
  background-color: #35945e;
}

.nav-links {
  margin-top: 2rem;
}

.nav-links a {
  color: #42b883;
  text-decoration: none;
  font-weight: 500;
}

.nav-links a:hover {
  text-decoration: underline;
}
</style>
