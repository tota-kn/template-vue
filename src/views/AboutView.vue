<script setup lang="ts">
import { ref } from 'vue'

const features = ref([
  { id: 1, name: 'Vue 3', description: 'Composition API を使用' },
  { id: 2, name: 'TypeScript', description: '型安全な開発' },
  { id: 3, name: 'Vue Router', description: 'SPAルーティング' },
  { id: 4, name: 'Vite', description: '高速な開発サーバー' }
])
</script>

<template>
  <div class="about">
    <h1>About</h1>
    <p>このプロジェクトの特徴</p>

    <div class="features">
      <div v-for="feature in features" :key="feature.id" class="feature-card">
        <h3>{{ feature.name }}</h3>
        <p>{{ feature.description }}</p>
      </div>
    </div>

    <nav class="nav-links">
      <RouterLink to="/">ホームへ戻る</RouterLink>
    </nav>
  </div>
</template>

<style scoped>
.about {
  text-align: center;
  padding: 2rem;
}

h1 {
  color: #42b883;
  margin-bottom: 1rem;
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin: 2rem 0;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
}

.feature-card {
  background-color: #f8f8f8;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.feature-card h3 {
  color: #35495e;
  margin-bottom: 0.5rem;
}

.feature-card p {
  color: #666;
  font-size: 0.9rem;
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
