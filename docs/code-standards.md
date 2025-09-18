# Auto Cargo Taro 代码规范

## 一、TypeScript 编码规范

### 1. 类型定义

#### 基础类型
```typescript
// ✅ 好的做法
const count: number = 10
const name: string = 'Auto Cargo'
const isActive: boolean = true
const list: string[] = ['item1', 'item2']

// ❌ 避免使用
const count = 10 as any
const data: any = fetchData()
```

#### 接口定义
```typescript
// ✅ 好的做法 - 使用 interface 定义对象结构
interface User {
  id: string
  name: string
  age?: number // 可选属性
  readonly createTime: string // 只读属性
}

// 接口继承
interface Driver extends User {
  licenseNumber: string
  vehicleId: string
}

// ✅ 好的做法 - 类型别名用于联合类型和工具类型
type Status = 'pending' | 'loading' | 'success' | 'error'
type AsyncState<T> = {
  data: T | null
  loading: boolean
  error: Error | null
}
```

#### 枚举使用
```typescript
// ✅ 好的做法 - 使用 const enum 减少编译后代码
const enum OrderStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  SHIPPED = 'SHIPPED',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED'
}

// 使用映射对象替代数值枚举
const CargoType = {
  STANDARD: 'standard',
  FRAGILE: 'fragile',
  DANGEROUS: 'dangerous',
  REFRIGERATED: 'refrigerated'
} as const

type CargoTypeValue = typeof CargoType[keyof typeof CargoType]
```

### 2. 函数规范

```typescript
// ✅ 好的做法 - 明确参数和返回类型
function calculateFreight(weight: number, distance: number): number {
  return weight * distance * 0.5
}

// ✅ 好的做法 - 使用箭头函数和类型注解
const formatPrice = (price: number): string => {
  return `¥${price.toFixed(2)}`
}

// ✅ 好的做法 - 函数重载
function getCargoInfo(id: string): Promise<Cargo>
function getCargoInfo(ids: string[]): Promise<Cargo[]>
function getCargoInfo(param: string | string[]): Promise<Cargo | Cargo[]> {
  // 实现
}

// ✅ 好的做法 - 可选参数和默认值
interface QueryOptions {
  page?: number
  pageSize?: number
  sortBy?: string
}

const fetchOrders = async (options: QueryOptions = {}): Promise<Order[]> => {
  const { page = 1, pageSize = 10, sortBy = 'createTime' } = options
  // 实现
}
```

### 3. 泛型使用

```typescript
// ✅ 好的做法 - 泛型函数
function getFirstItem<T>(items: T[]): T | undefined {
  return items[0]
}

// ✅ 好的做法 - 泛型接口
interface ApiResponse<T> {
  code: number
  message: string
  data: T
  timestamp: number
}

// ✅ 好的做法 - 泛型约束
interface HasId {
  id: string
}

function findById<T extends HasId>(items: T[], id: string): T | undefined {
  return items.find(item => item.id === id)
}
```

## 二、React/Taro 组件规范

### 1. 函数组件

```typescript
// ✅ 好的做法 - 函数组件定义
import { FC, memo } from 'react'
import { View, Text } from '@tarojs/components'
import './index.scss'

interface CargoCardProps {
  id: string
  title: string
  weight: number
  status: OrderStatus
  onPress?: (id: string) => void
}

const CargoCard: FC<CargoCardProps> = memo(({
  id,
  title,
  weight,
  status,
  onPress
}) => {
  const handlePress = () => {
    onPress?.(id)
  }

  return (
    <View className="cargo-card" onClick={handlePress}>
      <Text className="cargo-card__title">{title}</Text>
      <Text className="cargo-card__weight">{weight}kg</Text>
      <Text className="cargo-card__status">{status}</Text>
    </View>
  )
})

CargoCard.displayName = 'CargoCard'

export default CargoCard
```

### 2. Hooks 使用规范

```typescript
// ✅ 好的做法 - 自定义 Hook
import { useState, useEffect, useCallback } from 'react'
import Taro from '@tarojs/taro'

interface UseRequestOptions<T> {
  manual?: boolean
  onSuccess?: (data: T) => void
  onError?: (error: Error) => void
}

function useRequest<T>(
  service: () => Promise<T>,
  options: UseRequestOptions<T> = {}
) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(!options.manual)
  const [error, setError] = useState<Error | null>(null)

  const run = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const result = await service()
      setData(result)
      options.onSuccess?.(result)
    } catch (err) {
      const error = err as Error
      setError(error)
      options.onError?.(error)
    } finally {
      setLoading(false)
    }
  }, [service, options])

  useEffect(() => {
    if (!options.manual) {
      run()
    }
  }, [])

  return { data, loading, error, run }
}
```

### 3. 状态管理

```typescript
// ✅ 好的做法 - 使用 Context 进行状态管理
import { createContext, useContext, useReducer, FC, PropsWithChildren } from 'react'

interface AppState {
  user: User | null
  orders: Order[]
  currentLocation: Location | null
}

type AppAction =
  | { type: 'SET_USER'; payload: User }
  | { type: 'SET_ORDERS'; payload: Order[] }
  | { type: 'UPDATE_LOCATION'; payload: Location }
  | { type: 'LOGOUT' }

const initialState: AppState = {
  user: null,
  orders: [],
  currentLocation: null
}

const AppContext = createContext<{
  state: AppState
  dispatch: React.Dispatch<AppAction>
} | null>(null)

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload }
    case 'SET_ORDERS':
      return { ...state, orders: action.payload }
    case 'UPDATE_LOCATION':
      return { ...state, currentLocation: action.payload }
    case 'LOGOUT':
      return initialState
    default:
      return state
  }
}

export const AppProvider: FC<PropsWithChildren> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState)

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export const useAppContext = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider')
  }
  return context
}
```

## 三、Taro 特定规范

### 1. 页面配置

```typescript
// pages/order/detail/index.config.ts
export default definePageConfig({
  navigationBarTitleText: '订单详情',
  navigationBarBackgroundColor: '#ffffff',
  navigationBarTextStyle: 'black',
  enablePullDownRefresh: true,
  backgroundTextStyle: 'dark'
})
```

### 2. 生命周期使用

```typescript
import { useDidShow, useDidHide, usePullDownRefresh, useReachBottom } from '@tarojs/taro'

const OrderList: FC = () => {
  // 页面显示时触发
  useDidShow(() => {
    console.log('页面显示')
    fetchLatestOrders()
  })

  // 页面隐藏时触发
  useDidHide(() => {
    console.log('页面隐藏')
    clearTimer()
  })

  // 下拉刷新
  usePullDownRefresh(async () => {
    await refreshOrders()
    Taro.stopPullDownRefresh()
  })

  // 上拉加载
  useReachBottom(() => {
    loadMoreOrders()
  })

  return <View>{/* 页面内容 */}</View>
}
```

### 3. 跨平台兼容

```typescript
// ✅ 好的做法 - 平台判断
import Taro from '@tarojs/taro'

const getPlatformSpecificStyle = () => {
  switch (process.env.TARO_ENV) {
    case 'weapp':
      return { paddingTop: '44px' }
    case 'h5':
      return { paddingTop: '64px' }
    case 'alipay':
      return { paddingTop: '48px' }
    default:
      return {}
  }
}

// ✅ 好的做法 - 条件编译
const LoginButton: FC = () => {
  const handleLogin = async () => {
    if (process.env.TARO_ENV === 'weapp') {
      // 微信登录
      const { code } = await Taro.login()
      // 处理微信登录逻辑
    } else if (process.env.TARO_ENV === 'alipay') {
      // 支付宝登录
      const { authCode } = await Taro.getAuthCode()
      // 处理支付宝登录逻辑
    } else {
      // H5 或其他平台登录
      // 跳转到登录页面
    }
  }

  return <Button onClick={handleLogin}>登录</Button>
}
```

## 四、样式规范

### 1. 命名规范

```scss
// ✅ 好的做法 - BEM 命名
.cargo-card {
  &__header {
    display: flex;
    justify-content: space-between;
  }

  &__title {
    font-size: 32rpx;
    font-weight: 500;
  }

  &__status {
    &--pending {
      color: #ff9500;
    }

    &--completed {
      color: #4cd964;
    }
  }

  &--highlighted {
    background-color: #f0f8ff;
  }
}
```

### 2. 样式组织

```scss
// styles/variables.scss
// 颜色变量
$primary-color: #1890ff;
$success-color: #52c41a;
$warning-color: #faad14;
$error-color: #f5222d;

// 间距变量
$spacing-xs: 8rpx;
$spacing-sm: 16rpx;
$spacing-md: 24rpx;
$spacing-lg: 32rpx;
$spacing-xl: 48rpx;

// 字体大小
$font-size-xs: 24rpx;
$font-size-sm: 28rpx;
$font-size-md: 32rpx;
$font-size-lg: 36rpx;
$font-size-xl: 40rpx;

// styles/mixins.scss
@mixin flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
}

@mixin ellipsis($lines: 1) {
  @if $lines == 1 {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  } @else {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: $lines;
    overflow: hidden;
  }
}
```

## 五、API 服务规范

### 1. 请求封装

```typescript
// services/request.ts
import Taro from '@tarojs/taro'

interface RequestConfig extends Partial<Taro.request.Option> {
  showLoading?: boolean
  showError?: boolean
}

class Request {
  private baseURL: string
  private timeout: number

  constructor() {
    this.baseURL = process.env.API_BASE_URL || ''
    this.timeout = 30000
  }

  private async request<T>(config: RequestConfig): Promise<ApiResponse<T>> {
    const { showLoading = true, showError = true, ...restConfig } = config

    if (showLoading) {
      Taro.showLoading({ title: '加载中...' })
    }

    try {
      const token = Taro.getStorageSync('token')

      const response = await Taro.request({
        ...restConfig,
        url: `${this.baseURL}${restConfig.url}`,
        timeout: this.timeout,
        header: {
          'Content-Type': 'application/json',
          'Authorization': token ? `Bearer ${token}` : '',
          ...restConfig.header
        }
      })

      if (response.statusCode === 200) {
        return response.data as ApiResponse<T>
      }

      throw new Error(response.data?.message || '请求失败')
    } catch (error) {
      if (showError) {
        Taro.showToast({
          title: error.message || '网络错误',
          icon: 'none'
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
    return this.request<T>({
      ...config,
      url,
      method: 'GET',
      data: params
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
}

export default new Request()
```

### 2. API 模块化

```typescript
// services/api/order.ts
import request from '../request'

export interface CreateOrderParams {
  cargoId: string
  driverId: string
  startLocation: Location
  endLocation: Location
  expectedDeliveryTime: string
}

export const orderApi = {
  // 获取订单列表
  getOrders: (params: QueryOptions) =>
    request.get<Order[]>('/orders', params),

  // 获取订单详情
  getOrderDetail: (id: string) =>
    request.get<Order>(`/orders/${id}`),

  // 创建订单
  createOrder: (data: CreateOrderParams) =>
    request.post<Order>('/orders', data),

  // 更新订单状态
  updateOrderStatus: (id: string, status: OrderStatus) =>
    request.put<Order>(`/orders/${id}/status`, { status }),

  // 取消订单
  cancelOrder: (id: string, reason: string) =>
    request.post<void>(`/orders/${id}/cancel`, { reason })
}
```

## 六、测试规范

### 1. 单元测试

```typescript
// utils/__tests__/formatters.test.ts
import { formatPrice, formatWeight, formatDistance } from '../formatters'

describe('formatters', () => {
  describe('formatPrice', () => {
    it('应该正确格式化价格', () => {
      expect(formatPrice(100)).toBe('¥100.00')
      expect(formatPrice(99.9)).toBe('¥99.90')
      expect(formatPrice(0)).toBe('¥0.00')
    })

    it('应该处理负数', () => {
      expect(formatPrice(-100)).toBe('-¥100.00')
    })
  })

  describe('formatWeight', () => {
    it('应该正确格式化重量', () => {
      expect(formatWeight(1000)).toBe('1000kg')
      expect(formatWeight(500.5)).toBe('500.5kg')
    })
  })
})
```

### 2. 组件测试

```typescript
// components/__tests__/CargoCard.test.tsx
import { render, fireEvent } from '@testing-library/react'
import CargoCard from '../CargoCard'

describe('CargoCard', () => {
  const mockProps = {
    id: '1',
    title: '测试货物',
    weight: 100,
    status: OrderStatus.PENDING,
    onPress: jest.fn()
  }

  it('应该正确渲染组件', () => {
    const { getByText } = render(<CargoCard {...mockProps} />)

    expect(getByText('测试货物')).toBeInTheDocument()
    expect(getByText('100kg')).toBeInTheDocument()
    expect(getByText('PENDING')).toBeInTheDocument()
  })

  it('点击时应该触发 onPress', () => {
    const { container } = render(<CargoCard {...mockProps} />)
    const card = container.querySelector('.cargo-card')

    fireEvent.click(card!)

    expect(mockProps.onPress).toHaveBeenCalledWith('1')
  })
})
```

## 七、性能优化规范

### 1. 组件优化

```typescript
// ✅ 好的做法 - 使用 memo 和 useCallback
import { FC, memo, useCallback, useMemo } from 'react'

interface ExpensiveListProps {
  items: Item[]
  filter: string
  onItemClick: (id: string) => void
}

const ExpensiveList: FC<ExpensiveListProps> = memo(({
  items,
  filter,
  onItemClick
}) => {
  // 使用 useMemo 缓存计算结果
  const filteredItems = useMemo(() => {
    return items.filter(item =>
      item.name.toLowerCase().includes(filter.toLowerCase())
    )
  }, [items, filter])

  // 使用 useCallback 缓存函数
  const handleItemClick = useCallback((id: string) => {
    onItemClick(id)
  }, [onItemClick])

  return (
    <View>
      {filteredItems.map(item => (
        <View key={item.id} onClick={() => handleItemClick(item.id)}>
          {item.name}
        </View>
      ))}
    </View>
  )
})
```

### 2. 虚拟列表

```typescript
// ✅ 好的做法 - 长列表使用虚拟滚动
import { VirtualList } from '@tarojs/components/virtual-list'

const OrderList: FC = () => {
  const [orders] = useState<Order[]>(/* 大量数据 */)

  const renderItem = (item: Order) => (
    <View key={item.id} className="order-item">
      {/* 渲染项内容 */}
    </View>
  )

  return (
    <VirtualList
      height={800}
      width="100%"
      itemData={orders}
      itemCount={orders.length}
      itemSize={100}
      overscan={5}
    >
      {renderItem}
    </VirtualList>
  )
}
```

## 八、错误处理规范

```typescript
// ✅ 好的做法 - 统一错误处理
class AppError extends Error {
  code: string
  statusCode: number

  constructor(message: string, code: string, statusCode: number = 500) {
    super(message)
    this.code = code
    this.statusCode = statusCode
    this.name = 'AppError'
  }
}

// 错误边界组件
import { Component, ReactNode } from 'react'

interface ErrorBoundaryState {
  hasError: boolean
  error: Error | null
}

class ErrorBoundary extends Component<
  { children: ReactNode },
  ErrorBoundaryState
> {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: any) {
    console.error('错误边界捕获异常:', error, errorInfo)
    // 上报错误到监控系统
  }

  render() {
    if (this.state.hasError) {
      return (
        <View className="error-page">
          <Text>出错了</Text>
          <Button onClick={() => this.setState({ hasError: false })}>
            重试
          </Button>
        </View>
      )
    }

    return this.props.children
  }
}
```

## 九、代码注释规范

```typescript
/**
 * 计算货物运费
 * @param weight - 货物重量（kg）
 * @param distance - 运输距离（km）
 * @param cargoType - 货物类型
 * @returns 运费金额（元）
 * @example
 * ```typescript
 * const freight = calculateFreight(100, 500, 'standard')
 * console.log(freight) // 2500
 * ```
 */
export function calculateFreight(
  weight: number,
  distance: number,
  cargoType: CargoTypeValue = 'standard'
): number {
  // 基础费率
  const baseRate = 0.05

  // 根据货物类型计算附加费率
  const typeMultiplier = {
    standard: 1,
    fragile: 1.5,
    dangerous: 2,
    refrigerated: 1.8
  }[cargoType]

  // TODO: 添加节假日加价逻辑
  // FIXME: 处理超重货物的特殊计价

  return weight * distance * baseRate * typeMultiplier
}
```

## 十、Git 提交规范

```bash
# 提交信息格式
<type>(<scope>): <subject>

# 示例
feat(order): 添加订单导出功能
fix(login): 修复微信授权登录失败问题
docs(api): 更新 API 文档
style(cargo): 调整货物卡片样式
refactor(utils): 重构日期格式化函数
perf(list): 优化长列表滚动性能
test(order): 添加订单创建单元测试
chore(deps): 升级 Taro 版本到 4.0.6
```

这份代码规范涵盖了 TypeScript、React/Taro、样式、API、测试等各个方面的最佳实践，可以帮助团队保持代码质量和一致性。