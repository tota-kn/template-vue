<script setup lang="ts">
import { ref } from 'vue'
import { useApi } from '../composables/useApi'

interface Post {
  userId: number
  id: number
  title: string
  body: string
}

const apiUrl = ref('https://jsonplaceholder.typicode.com/posts/1')
const { data, error, isLoading, isError, execute } = useApi<Post>()

const handleFetch = async () => {
  await execute(apiUrl.value)
}
</script>

<template>
  <div class="max-w-4xl mx-auto p-6 space-y-6">
    <div class="bg-white rounded-lg shadow p-6">
      <h2 class="text-2xl font-bold mb-4 text-gray-800">REST API Viewer</h2>

      <!-- 入力フォーム -->
      <div class="space-y-4">
        <div>
          <label
            for="api-url"
            class="block text-sm font-medium text-gray-700 mb-2"
          >
            API URL
          </label>
          <input
            id="api-url"
            v-model="apiUrl"
            type="text"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="https://api.example.com/data"
          />
        </div>

        <button
          @click="handleFetch"
          :disabled="isLoading"
          class="w-full px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {{ isLoading ? '読み込み中...' : 'リクエスト実行' }}
        </button>
      </div>
    </div>

    <!-- ローディング状態 -->
    <div
      v-if="isLoading"
      class="bg-blue-50 border border-blue-200 rounded-lg p-6 flex items-center justify-center"
    >
      <div class="flex items-center space-x-3">
        <div
          class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"
          aria-label="Loading"
        ></div>
        <span class="text-blue-700 font-medium">データを取得中...</span>
      </div>
    </div>

    <!-- エラー状態 -->
    <div
      v-if="isError && error"
      class="bg-red-50 border border-red-200 rounded-lg p-6"
      role="alert"
    >
      <div class="flex items-start space-x-3">
        <svg
          class="h-6 w-6 text-red-600 mt-0.5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <div class="flex-1">
          <h3 class="text-red-800 font-semibold mb-2">エラーが発生しました</h3>
          <p class="text-red-700 mb-2">{{ error.message }}</p>
          <div v-if="error.status" class="text-sm text-red-600">
            ステータスコード: {{ error.status }}
          </div>
          <details v-if="error.details" class="mt-3">
            <summary
              class="text-sm text-red-600 cursor-pointer hover:text-red-800"
            >
              詳細を表示
            </summary>
            <pre
              class="mt-2 text-xs bg-red-100 p-3 rounded overflow-x-auto"
            ><code>{{ error.details }}</code></pre>
          </details>
        </div>
      </div>
    </div>

    <!-- 成功状態 - JSONデータ表示 -->
    <div
      v-if="!isError && data"
      class="bg-green-50 border border-green-200 rounded-lg p-6"
    >
      <div class="flex items-center space-x-2 mb-4">
        <svg
          class="h-6 w-6 text-green-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <h3 class="text-green-800 font-semibold">レスポンス成功</h3>
      </div>

      <div class="bg-white rounded border border-green-300 p-4 overflow-x-auto">
        <pre
          class="text-sm text-gray-800"
        ><code>{{ JSON.stringify(data, null, 2) }}</code></pre>
      </div>
    </div>

    <!-- 使用例 -->
    <div class="bg-gray-50 border border-gray-200 rounded-lg p-6">
      <h3 class="text-lg font-semibold text-gray-800 mb-3">試せるAPI例</h3>
      <ul class="space-y-2 text-sm text-gray-700">
        <li>
          <code class="bg-gray-200 px-2 py-1 rounded"
            >https://jsonplaceholder.typicode.com/posts/1</code
          >
          - 単一の投稿
        </li>
        <li>
          <code class="bg-gray-200 px-2 py-1 rounded"
            >https://jsonplaceholder.typicode.com/posts</code
          >
          - 投稿一覧
        </li>
        <li>
          <code class="bg-gray-200 px-2 py-1 rounded"
            >https://jsonplaceholder.typicode.com/users/1</code
          >
          - ユーザー情報
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
/* カスタムスタイルが必要な場合はここに追加 */
</style>
