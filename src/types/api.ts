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
  pathParams?: Record<string, string | number>
}

/**
 * APIエンドポイント定義の例
 * プロジェクト固有のAPIエンドポイントを定義する際の参考用
 */
export interface ApiEndpoint {
  'https://jsonplaceholder.typicode.com': {
    '/posts/:id': {
      GET: {
        request: {
          queryParams?: {
            hoge: number
          }
          pathParams: {
            id: number
          }
        }
        response: {
          userId: number
          id: number
          title: string
          body: string
        }
      }
    }
  }
}
