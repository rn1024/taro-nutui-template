import { useRef, useCallback, useEffect } from 'react'

/**
 * 节流函数 Hook
 * @param fn - 需要节流的函数
 * @param delay - 节流时间间隔（毫秒）
 * @returns 节流后的函数
 */
export function useThrottle<T extends (...args: any[]) => any>(
  fn: T,
  delay: number = 500
): T {
  const timerRef = useRef<NodeJS.Timeout>()
  const lastRunRef = useRef(0)
  const fnRef = useRef(fn)

  // 更新函数引用
  useEffect(() => {
    fnRef.current = fn
  })

  // 清理定时器
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
    }
  }, [])

  const throttledFn = useCallback(
    (...args: Parameters<T>) => {
      const now = Date.now()
      const remaining = delay - (now - lastRunRef.current)

      if (remaining <= 0) {
        // 可以立即执行
        lastRunRef.current = now
        fnRef.current(...args)
      } else {
        // 需要等待
        if (timerRef.current) {
          clearTimeout(timerRef.current)
        }

        timerRef.current = setTimeout(() => {
          lastRunRef.current = Date.now()
          fnRef.current(...args)
        }, remaining)
      }
    },
    [delay]
  ) as T

  return throttledFn
}