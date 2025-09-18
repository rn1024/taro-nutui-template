import { useState, useEffect, useCallback } from 'react'
import Taro from '@tarojs/taro'

interface LocationInfo {
  latitude: number
  longitude: number
  speed: number | null
  accuracy: number
  altitude: number | null
  verticalAccuracy: number | null
  horizontalAccuracy: number | null
}

interface UseLocationOptions {
  enableHighAccuracy?: boolean // 是否开启高精度
  watch?: boolean // 是否持续监听位置变化
  onSuccess?: (location: LocationInfo) => void
  onError?: (error: Error) => void
}

interface UseLocationResult {
  location: LocationInfo | null
  error: Error | null
  loading: boolean
  refresh: () => void
}

export function useLocation(options: UseLocationOptions = {}): UseLocationResult {
  const {
    enableHighAccuracy = true,
    watch = false,
    onSuccess,
    onError
  } = options

  const [location, setLocation] = useState<LocationInfo | null>(null)
  const [error, setError] = useState<Error | null>(null)
  const [loading, setLoading] = useState(true)

  // 获取位置
  const getLocation = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      // 首先检查权限
      const authResult = await Taro.getSetting()
      if (authResult.authSetting['scope.userLocation'] === false) {
        // 用户拒绝了位置权限，引导用户开启
        const modalResult = await Taro.showModal({
          title: '位置权限申请',
          content: '需要获取您的位置信息以提供更好的服务',
          confirmText: '去设置',
          cancelText: '取消'
        })

        if (modalResult.confirm) {
          await Taro.openSetting()
        } else {
          throw new Error('用户拒绝授权位置信息')
        }
      }

      // 获取位置
      const res = await Taro.getLocation({
        type: 'gcj02', // 返回国测局坐标
        altitude: true,
        isHighAccuracy: enableHighAccuracy
      })

      const locationInfo: LocationInfo = {
        latitude: res.latitude,
        longitude: res.longitude,
        speed: res.speed,
        accuracy: res.accuracy,
        altitude: res.altitude,
        verticalAccuracy: res.verticalAccuracy,
        horizontalAccuracy: res.horizontalAccuracy
      }

      setLocation(locationInfo)
      onSuccess?.(locationInfo)
    } catch (err) {
      const error = new Error(err?.errMsg || '获取位置失败')
      setError(error)
      onError?.(error)
    } finally {
      setLoading(false)
    }
  }, [enableHighAccuracy, onSuccess, onError])

  // 持续监听位置变化
  useEffect(() => {
    if (watch && process.env.TARO_ENV === 'weapp') {
      const watchId = Taro.onLocationChange((res) => {
        const locationInfo: LocationInfo = {
          latitude: res.latitude,
          longitude: res.longitude,
          speed: res.speed,
          accuracy: res.accuracy,
          altitude: res.altitude,
          verticalAccuracy: res.verticalAccuracy,
          horizontalAccuracy: res.horizontalAccuracy
        }
        setLocation(locationInfo)
        onSuccess?.(locationInfo)
      })

      Taro.onLocationChangeError((err) => {
        const error = new Error(err.errMsg || '监听位置变化失败')
        setError(error)
        onError?.(error)
      })

      // 开始监听
      Taro.startLocationUpdate({
        fail: (err) => {
          const error = new Error(err.errMsg || '开始监听位置失败')
          setError(error)
          onError?.(error)
        }
      })

      return () => {
        Taro.stopLocationUpdate()
        Taro.offLocationChange(watchId)
        Taro.offLocationChangeError()
      }
    } else {
      // 单次获取位置
      getLocation()
    }
  }, [watch])

  return {
    location,
    error,
    loading,
    refresh: getLocation
  }
}