import Taro from '@tarojs/taro'
import { tokenStorage } from '../utils/storage'

interface RequestConfig extends Partial<Taro.request.Option> {
  showLoading?: boolean
  showError?: boolean
  retryCount?: number
}

interface ApiResponse<T> {
  code: number
  message: string
  data: T
  timestamp: number
}

class Request {
  private baseURL: string
  private timeout: number
  private retryDelay: number

  constructor() {
    this.baseURL = process.env.API_BASE_URL || 'https://api.autocargo.com'
    this.timeout = 30000
    this.retryDelay = 1000
  }

  private async request<T>(config: RequestConfig): Promise<ApiResponse<T>> {
    const {
      showLoading = true,
      showError = true,
      retryCount = 0,
      ...restConfig
    } = config

    if (showLoading) {
      Taro.showLoading({ title: '加载中...', mask: true })
    }

    try {
      const token = await tokenStorage.get()

      const response = await Taro.request({
        ...restConfig,
        url: `${this.baseURL}${restConfig.url}`,
        timeout: this.timeout,
        header: {
          'Content-Type': 'application/json',
          'Authorization': token ? `Bearer ${token}` : '',
          'X-Platform': process.env.TARO_ENV,
          ...restConfig.header
        }
      })

      if (response.statusCode === 200) {
        const result = response.data as ApiResponse<T>

        if (result.code === 0) {
          return result
        } else if (result.code === 401) {
          // Token过期，清除本地存储并跳转到登录页
          await tokenStorage.remove()
          Taro.navigateTo({ url: '/pages/login/index' })
          throw new Error('登录已过期，请重新登录')
        } else {
          throw new Error(result.message || '请求失败')
        }
      }

      // 处理HTTP错误状态码
      if (response.statusCode === 401) {
        await tokenStorage.remove()
        Taro.navigateTo({ url: '/pages/login/index' })
        throw new Error('未授权，请登录')
      } else if (response.statusCode >= 500) {
        throw new Error('服务器错误，请稍后重试')
      } else if (response.statusCode === 404) {
        throw new Error('请求的资源不存在')
      } else {
        throw new Error(`请求失败: ${response.statusCode}`)
      }
    } catch (error: any) {
      // 网络错误重试机制
      if (retryCount > 0 && error.errMsg?.includes('request:fail')) {
        await new Promise(resolve => setTimeout(resolve, this.retryDelay))
        return this.request({
          ...config,
          retryCount: retryCount - 1
        })
      }

      if (showError) {
        Taro.showToast({
          title: error.message || '网络错误',
          icon: 'none',
          duration: 2000
        })
      }

      throw error
    } finally {
      if (showLoading) {
        Taro.hideLoading()
      }
    }
  }

  get<T>(url: string, params?: any, config?: RequestConfig) {
    // 构建查询字符串
    const queryString = params
      ? '?' + Object.entries(params)
          .filter(([_, value]) => value !== undefined && value !== null)
          .map(([key, value]) => `${key}=${encodeURIComponent(value as string)}`)
          .join('&')
      : ''

    return this.request<T>({
      ...config,
      url: url + queryString,
      method: 'GET'
    })
  }

  post<T>(url: string, data?: any, config?: RequestConfig) {
    return this.request<T>({
      ...config,
      url,
      method: 'POST',
      data
    })
  }

  put<T>(url: string, data?: any, config?: RequestConfig) {
    return this.request<T>({
      ...config,
      url,
      method: 'PUT',
      data
    })
  }

  delete<T>(url: string, params?: any, config?: RequestConfig) {
    return this.request<T>({
      ...config,
      url,
      method: 'DELETE',
      data: params
    })
  }

  upload<T>(url: string, filePath: string, formData?: any, config?: RequestConfig) {
    return new Promise<ApiResponse<T>>((resolve, reject) => {
      const token = tokenStorage.getSync()

      Taro.uploadFile({
        url: `${this.baseURL}${url}`,
        filePath,
        name: 'file',
        formData,
        header: {
          'Authorization': token ? `Bearer ${token}` : '',
          ...config?.header
        },
        success: (res) => {
          if (res.statusCode === 200) {
            const result = JSON.parse(res.data) as ApiResponse<T>
            resolve(result)
          } else {
            reject(new Error('上传失败'))
          }
        },
        fail: (err) => {
          reject(err)
        }
      })
    })
  }
}

export default new Request()
export type { ApiResponse }