/**
 * 全局数据管理模块（轻量级状态管理）
 * 适用于简单的全局数据共享场景
 */

interface GlobalData {
  [key: string]: any
}

class GlobalDataManager {
  private data: GlobalData = {}
  private listeners: Map<string, Set<(value: any) => void>> = new Map()

  /**
   * 设置全局数据
   * @param key - 数据键名
   * @param value - 数据值
   */
  set(key: string, value: any): void {
    const oldValue = this.data[key]
    this.data[key] = value

    // 触发监听器
    if (oldValue !== value) {
      this.notify(key, value)
    }
  }

  /**
   * 获取全局数据
   * @param key - 数据键名
   * @returns 数据值
   */
  get<T = any>(key: string): T | undefined {
    return this.data[key] as T
  }

  /**
   * 批量设置全局数据
   * @param data - 数据对象
   */
  setMultiple(data: GlobalData): void {
    Object.entries(data).forEach(([key, value]) => {
      this.set(key, value)
    })
  }

  /**
   * 获取所有全局数据
   * @returns 所有数据
   */
  getAll(): GlobalData {
    return { ...this.data }
  }

  /**
   * 删除全局数据
   * @param key - 数据键名
   */
  remove(key: string): void {
    delete this.data[key]
    this.notify(key, undefined)
  }

  /**
   * 清空所有全局数据
   */
  clear(): void {
    const keys = Object.keys(this.data)
    this.data = {}
    keys.forEach(key => this.notify(key, undefined))
  }

  /**
   * 监听数据变化
   * @param key - 数据键名
   * @param listener - 监听函数
   * @returns 取消监听函数
   */
  watch(key: string, listener: (value: any) => void): () => void {
    if (!this.listeners.has(key)) {
      this.listeners.set(key, new Set())
    }

    const listeners = this.listeners.get(key)!
    listeners.add(listener)

    // 返回取消监听函数
    return () => {
      listeners.delete(listener)
      if (listeners.size === 0) {
        this.listeners.delete(key)
      }
    }
  }

  /**
   * 通知监听器
   * @param key - 数据键名
   * @param value - 新值
   */
  private notify(key: string, value: any): void {
    const listeners = this.listeners.get(key)
    if (listeners) {
      listeners.forEach(listener => {
        try {
          listener(value)
        } catch (error) {
          console.error('Global data listener error:', error)
        }
      })
    }
  }

  /**
   * 检查是否存在某个键
   * @param key - 数据键名
   * @returns 是否存在
   */
  has(key: string): boolean {
    return key in this.data
  }
}

// 导出单例实例
const globalData = new GlobalDataManager()

export default globalData

// 导出常用的全局数据键名
export const GLOBAL_KEYS = {
  // 系统配置
  SYSTEM_CONFIG: 'systemConfig',
  API_VERSION: 'apiVersion',

  // 临时数据
  TEMP_ORDER_DATA: 'tempOrderData',
  SELECTED_CARGO: 'selectedCargo',
  SELECTED_DRIVER: 'selectedDriver',

  // 缓存数据
  CARGO_TYPE_LIST: 'cargoTypeList',
  VEHICLE_TYPE_LIST: 'vehicleTypeList',
  CITY_LIST: 'cityList',

  // UI状态
  TAB_INDEX: 'tabIndex',
  FILTER_OPTIONS: 'filterOptions'
} as const