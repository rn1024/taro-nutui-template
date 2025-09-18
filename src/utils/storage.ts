import Taro from '@tarojs/taro'

const STORAGE_PREFIX = 'auto_cargo_'

/**
 * 设置存储
 * @param key - 存储键名
 * @param data - 存储数据
 * @param expire - 过期时间（秒）
 */
export function setStorage(key: string, data: any, expire?: number): Promise<void> {
  return new Promise((resolve, reject) => {
    const storageData = {
      data,
      timestamp: Date.now(),
      expire: expire ? expire * 1000 : null
    }

    Taro.setStorage({
      key: STORAGE_PREFIX + key,
      data: storageData,
      success: () => resolve(),
      fail: (err) => reject(err)
    })
  })
}

/**
 * 获取存储
 * @param key - 存储键名
 * @returns 存储的数据
 */
export function getStorage<T = any>(key: string): Promise<T | null> {
  return new Promise((resolve) => {
    Taro.getStorage({
      key: STORAGE_PREFIX + key,
      success: (res) => {
        const storageData = res.data

        // 检查是否过期
        if (storageData.expire && Date.now() - storageData.timestamp > storageData.expire) {
          removeStorage(key)
          resolve(null)
        } else {
          resolve(storageData.data)
        }
      },
      fail: () => resolve(null)
    })
  })
}

/**
 * 移除存储
 * @param key - 存储键名
 */
export function removeStorage(key: string): Promise<void> {
  return new Promise((resolve, reject) => {
    Taro.removeStorage({
      key: STORAGE_PREFIX + key,
      success: () => resolve(),
      fail: (err) => reject(err)
    })
  })
}

/**
 * 清空所有存储
 */
export function clearStorage(): Promise<void> {
  return new Promise((resolve, reject) => {
    Taro.clearStorage({
      success: () => resolve(),
      fail: (err) => reject(err)
    })
  })
}

/**
 * 同步设置存储
 * @param key - 存储键名
 * @param data - 存储数据
 */
export function setStorageSync(key: string, data: any): void {
  try {
    Taro.setStorageSync(STORAGE_PREFIX + key, data)
  } catch (err) {
    console.error('设置存储失败:', err)
  }
}

/**
 * 同步获取存储
 * @param key - 存储键名
 * @returns 存储的数据
 */
export function getStorageSync<T = any>(key: string): T | null {
  try {
    return Taro.getStorageSync(STORAGE_PREFIX + key) || null
  } catch (err) {
    console.error('获取存储失败:', err)
    return null
  }
}

/**
 * 同步移除存储
 * @param key - 存储键名
 */
export function removeStorageSync(key: string): void {
  try {
    Taro.removeStorageSync(STORAGE_PREFIX + key)
  } catch (err) {
    console.error('移除存储失败:', err)
  }
}

// 用户信息存储
export const userStorage = {
  set: (data: any) => setStorage('user', data),
  get: () => getStorage('user'),
  remove: () => removeStorage('user'),
  setSync: (data: any) => setStorageSync('user', data),
  getSync: () => getStorageSync('user'),
  removeSync: () => removeStorageSync('user')
}

// Token存储
export const tokenStorage = {
  set: (token: string) => setStorage('token', token),
  get: () => getStorage<string>('token'),
  remove: () => removeStorage('token'),
  setSync: (token: string) => setStorageSync('token', token),
  getSync: () => getStorageSync<string>('token'),
  removeSync: () => removeStorageSync('token')
}