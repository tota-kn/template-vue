/**
 * API関連の型定義
 */

/**
 * APIリクエストの状態
 */
export type ApiState = 'idle' | 'loading' | 'success' | 'error'

/**
 * APIエラー型
 */
export interface ApiError {
  message: string
  status?: number
  details?: unknown
}

/**
 * APIレスポンス型
 */
export interface ApiResponse<T> {
  data: T | null
  error: ApiError | null
  isLoading: boolean
  isSuccess: boolean
  isError: boolean
}

/**
 * APIリクエストパラメータ
 */
export interface ApiRequestParams {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'
  headers?: Record<string, string>
  body?: unknown
  queryParams?: Record<string, string | number | boolean>
}

/**
 * APIエンドポイント定義の例
 * プロジェクト固有のAPIエンドポイントを定義する際の参考用
 */
export interface ExampleApiEndpoint {
  // JSONPlaceholderの例
  '/posts': {
    request: {
      method: 'GET'
      queryParams?: {
        userId?: number
      }
    }
    response: Array<{
      userId: number
      id: number
      title: string
      body: string
    }>
  }
  '/posts/:id': {
    request: {
      method: 'GET'
    }
    response: {
      userId: number
      id: number
      title: string
      body: string
    }
  }
}
