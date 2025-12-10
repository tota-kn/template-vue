import type { ApiError, ApiRequestParams } from '../types/api'

/**
 * URLにクエリパラメータを追加
 */
function addQueryParams(url: string, params?: Record<string, string | number | boolean>): string {
  if (!params || Object.keys(params).length === 0) {
    return url
  }

  const urlObj = new URL(url, window.location.origin)
  Object.entries(params).forEach(([key, value]) => {
    urlObj.searchParams.append(key, String(value))
  })

  return urlObj.toString()
}

/**
 * 型安全なAPIクライアント
 */
export async function fetchApi<TResponse>(
  url: string,
  params?: ApiRequestParams,
): Promise<TResponse> {
  const { method = 'GET', headers = {}, body, queryParams } = params || {}

  try {
    const finalUrl = addQueryParams(url, queryParams)

    const response = await fetch(finalUrl, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
      body: body ? JSON.stringify(body) : undefined,
    })

    if (!response.ok) {
      const errorData = await response.text()
      const error: ApiError = {
        message: `HTTP Error: ${response.status} ${response.statusText}`,
        status: response.status,
        details: errorData,
      }
      throw error
    }

    const data = await response.json()
    return data as TResponse
  } catch (error) {
    if ((error as ApiError).status) {
      throw error
    }

    // ネットワークエラーやその他のエラー
    const apiError: ApiError = {
      message: error instanceof Error ? error.message : 'Unknown error occurred',
      details: error,
    }
    throw apiError
  }
}

/**
 * APIクライアントのヘルパーメソッド
 */
export const apiClient = {
  get: <TResponse>(url: string, queryParams?: Record<string, string | number | boolean>) =>
    fetchApi<TResponse>(url, { method: 'GET', queryParams }),

  post: <TResponse, TBody = unknown>(url: string, body: TBody) =>
    fetchApi<TResponse>(url, { method: 'POST', body }),

  put: <TResponse, TBody = unknown>(url: string, body: TBody) =>
    fetchApi<TResponse>(url, { method: 'PUT', body }),

  delete: <TResponse>(url: string) => fetchApi<TResponse>(url, { method: 'DELETE' }),

  patch: <TResponse, TBody = unknown>(url: string, body: TBody) =>
    fetchApi<TResponse>(url, { method: 'PATCH', body }),
}
