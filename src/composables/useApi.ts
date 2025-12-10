import { ref, computed } from 'vue'
import type { ApiEndpoint, ApiError } from '../types/api'
import { fetchApi } from '../services/apiClient'
import type { ApiRequestParams } from '../types/api'

/**
 * APIリクエストを管理するComposable
 *
 * @template R APIレスポンスの型
 *
 * @example
 * ```typescript
 * interface Post {
 *   userId: number
 *   id: number
 *   title: string
 *   body: string
 * }
 *
 * const { data, error, isLoading, execute } = useApi<Post[]>()
 * await execute('https://jsonplaceholder.typicode.com/posts')
 * ```
 */
export function useApi<R, P extends ApiRequestParams>() {
  const data = ref<R | null>(null)
  const error = ref<ApiError | null>(null)
  const isLoading = ref(false)

  const isError = computed(() => !isLoading.value && error.value !== null)

  /**
   * APIリクエストを実行
   */
  const execute = async (url: string, params?: P): Promise<void> => {
    isLoading.value = true
    error.value = null
    data.value = null

    try {
      const response = await fetchApi<R>(url, params)
      data.value = response
    } catch (err) {
      error.value = err as ApiError
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 状態をリセット
   */
  const reset = () => {
    data.value = null
    error.value = null
    isLoading.value = false
  }

  return {
    data,
    error,
    isLoading,
    isError,
    execute,
    reset,
  }
}

export function usePostId() {
  return useApi<
    ApiEndpoint['https://jsonplaceholder.typicode.com']['/posts/:id']['GET']['response'],
    ApiEndpoint['https://jsonplaceholder.typicode.com']['/posts/:id']['GET']['request']
  >()
}
