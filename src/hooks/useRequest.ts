import { useState, useEffect, useCallback, useRef } from 'react'

interface UseRequestOptions<T> {
  manual?: boolean // 是否手动触发
  pollingInterval?: number // 轮询间隔
  retryCount?: number // 重试次数
  cacheKey?: string // 缓存键
  cacheTime?: number // 缓存时间（毫秒）
  refreshDeps?: any[] // 依赖刷新
  onSuccess?: (data: T) => void
  onError?: (error: Error) => void
  onFinally?: () => void
}

interface UseRequestResult<T> {
  data: T | null
  error: Error | null
  loading: boolean
  run: (...params: any[]) => Promise<void>
  refresh: () => Promise<void>
  cancel: () => void
  mutate: (data: T) => void
}

// 缓存管理
const requestCache = new Map<string, { data: any; timestamp: number }>()

export function useRequest<T>(
  service: (...args: any[]) => Promise<T>,
  options: UseRequestOptions<T> = {}
): UseRequestResult<T> {
  const {
    manual = false,
    pollingInterval,
    retryCount = 0,
    cacheKey,
    cacheTime = 5 * 60 * 1000, // 默认5分钟
    refreshDeps = [],
    onSuccess,
    onError,
    onFinally
  } = options

  const [data, setData] = useState<T | null>(null)
  const [error, setError] = useState<Error | null>(null)
  const [loading, setLoading] = useState(!manual)

  const serviceRef = useRef(service)
  const paramsRef = useRef<any[]>([])
  const retryCountRef = useRef(0)
  const pollingTimerRef = useRef<NodeJS.Timeout>()
  const unmountedRef = useRef(false)

  // 更新 service 引用
  useEffect(() => {
    serviceRef.current = service
  })

  // 取消请求
  const cancel = useCallback(() => {
    if (pollingTimerRef.current) {
      clearTimeout(pollingTimerRef.current)
      pollingTimerRef.current = undefined
    }
  }, [])

  // 执行请求
  const run = useCallback(async (...params: any[]) => {
    paramsRef.current = params

    // 检查缓存
    if (cacheKey) {
      const cached = requestCache.get(cacheKey)
      if (cached && Date.now() - cached.timestamp < cacheTime) {
        setData(cached.data)
        setLoading(false)
        setError(null)
        onSuccess?.(cached.data)
        return
      }
    }

    setLoading(true)
    setError(null)
    retryCountRef.current = 0

    const executeRequest = async (): Promise<void> => {
      try {
        const result = await serviceRef.current(...params)

        if (!unmountedRef.current) {
          setData(result)
          setError(null)

          // 更新缓存
          if (cacheKey) {
            requestCache.set(cacheKey, {
              data: result,
              timestamp: Date.now()
            })
          }

          onSuccess?.(result)

          // 轮询
          if (pollingInterval && pollingInterval > 0) {
            pollingTimerRef.current = setTimeout(() => {
              run(...params)
            }, pollingInterval)
          }
        }
      } catch (err) {
        const error = err as Error

        if (!unmountedRef.current) {
          // 重试逻辑
          if (retryCountRef.current < retryCount) {
            retryCountRef.current++
            await new Promise(resolve => setTimeout(resolve, 1000 * retryCountRef.current))
            return executeRequest()
          }

          setError(error)
          setData(null)
          onError?.(error)
        }
      } finally {
        if (!unmountedRef.current) {
          setLoading(false)
          onFinally?.()
        }
      }
    }

    await executeRequest()
  }, [cacheKey, cacheTime, onSuccess, onError, onFinally, pollingInterval, retryCount])

  // 刷新（使用上次的参数）
  const refresh = useCallback(async () => {
    await run(...paramsRef.current)
  }, [run])

  // 手动修改数据
  const mutate = useCallback((newData: T) => {
    setData(newData)
    if (cacheKey) {
      requestCache.set(cacheKey, {
        data: newData,
        timestamp: Date.now()
      })
    }
  }, [cacheKey])

  // 首次自动执行
  useEffect(() => {
    if (!manual) {
      run()
    }

    return () => {
      unmountedRef.current = true
      cancel()
    }
  }, [])

  // 依赖刷新
  useEffect(() => {
    if (refreshDeps.length > 0 && !manual) {
      refresh()
    }
  }, refreshDeps)

  return {
    data,
    error,
    loading,
    run,
    refresh,
    cancel,
    mutate
  }
}