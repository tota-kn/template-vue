import { ref, computed } from 'vue'
import type { ApiError, ApiResponse } from '../types/api'
import { fetchApi } from '../services/apiClient'
import type { ApiRequestParams } from '../types/api'

/**
 * APIリクエストを管理するComposable
 *
 * @template TResponse APIレスポンスの型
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
export function useApi<TResponse>() {
  const data = ref<TResponse | null>(null)
  const error = ref<ApiError | null>(null)
  const isLoading = ref(false)

  const isSuccess = computed(() => !isLoading.value && data.value !== null && error.value === null)
  const isError = computed(() => !isLoading.value && error.value !== null)

  /**
   * APIリクエストを実行
   */
  const execute = async (url: string, params?: ApiRequestParams): Promise<void> => {
    isLoading.value = true
    error.value = null
    data.value = null

    try {
      const response = await fetchApi<TResponse>(url, params)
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

  const response = computed<ApiResponse<TResponse>>(() => ({
    data: data.value,
    error: error.value,
    isLoading: isLoading.value,
    isSuccess: isSuccess.value,
    isError: isError.value,
  }))

  return {
    data,
    error,
    isLoading,
    isSuccess,
    isError,
    execute,
    reset,
    response,
  }
}

/**
 * 自動実行されるAPIリクエストを管理するComposable
 *
 * @template TResponse APIレスポンスの型
 *
 * @example
 * ```typescript
 * const { data, error, isLoading } = useApiFetch<Post[]>(
 *   'https://jsonplaceholder.typicode.com/posts'
 * )
 * ```
 */
export function useApiFetch<TResponse>(url: string, params?: ApiRequestParams) {
  const api = useApi<TResponse>()

  // 初回実行
  api.execute(url, params)

  return api
}
