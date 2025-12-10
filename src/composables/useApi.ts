import { ref, computed } from 'vue'
import type { ApiError } from '../types/api'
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

  const isError = computed(() => !isLoading.value && error.value !== null)

  /**
   * APIリクエストを実行
   */
  const execute = async (
    url: string,
    params?: ApiRequestParams
  ): Promise<void> => {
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

  return {
    data,
    error,
    isLoading,
    isError,
    execute,
    reset,
  }
}

/**
 * 自動実行されるAPIリクエストを管理するComposable（型安全版）
 *
 * @template TEndpoint エンドポイント型定義
 *
 * @example
 * ```typescript
 * // 型安全な呼び出し
 * const { data, error, isLoading } = useApiFetch<
 *   ApiEndpoint['https://jsonplaceholder.typicode.com']['/posts']
 * >('https://jsonplaceholder.typicode.com/posts')
 *
 * // メソッドを含む場合
 * const { data } = useApiFetch<
 *   ApiEndpoint['https://jsonplaceholder.typicode.com']['/posts/:id']['GET']
 * >('https://jsonplaceholder.typicode.com/posts/1')
 *
 * // data の型は自動的に推論される
 * ```
 */
export function useApiFetch<TEndpoint>(url: string, params?: ApiRequestParams) {
  type TResponse = TEndpoint extends { response: infer R } ? R : TEndpoint
  const api = useApi<TResponse>()

  // 初回実行
  api.execute(url, params)

  return api
}
