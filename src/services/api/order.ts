import request from '../request'

// 订单相关类型定义
export interface Location {
  latitude: number
  longitude: number
  address: string
  name?: string
}

export interface Order {
  id: string
  orderNo: string
  cargoId: string
  cargoName: string
  weight: number
  volume?: number
  cargoType: 'standard' | 'fragile' | 'dangerous' | 'refrigerated'
  driverId: string
  driverName: string
  driverPhone: string
  vehicleId: string
  plateNumber: string
  startLocation: Location
  endLocation: Location
  distance: number
  freight: number
  status: 'pending' | 'confirmed' | 'shipping' | 'delivered' | 'cancelled'
  expectedDeliveryTime: string
  actualDeliveryTime?: string
  createTime: string
  updateTime: string
  remark?: string
}

export interface CreateOrderParams {
  cargoId: string
  driverId: string
  vehicleId: string
  startLocation: Location
  endLocation: Location
  expectedDeliveryTime: string
  freight: number
  remark?: string
}

export interface UpdateOrderParams {
  status?: Order['status']
  actualDeliveryTime?: string
  remark?: string
}

export interface OrderListParams {
  page?: number
  pageSize?: number
  status?: Order['status']
  startDate?: string
  endDate?: string
  keyword?: string
  sortBy?: 'createTime' | 'freight' | 'distance'
  sortOrder?: 'asc' | 'desc'
}

export interface OrderListResponse {
  list: Order[]
  total: number
  page: number
  pageSize: number
}

export const orderApi = {
  // 获取订单列表
  getOrders: (params?: OrderListParams) =>
    request.get<OrderListResponse>('/orders', params),

  // 获取订单详情
  getOrderDetail: (id: string) =>
    request.get<Order>(`/orders/${id}`),

  // 创建订单
  createOrder: (params: CreateOrderParams) =>
    request.post<Order>('/orders', params),

  // 更新订单
  updateOrder: (id: string, params: UpdateOrderParams) =>
    request.put<Order>(`/orders/${id}`, params),

  // 取消订单
  cancelOrder: (id: string, reason: string) =>
    request.post<void>(`/orders/${id}/cancel`, { reason }),

  // 确认订单
  confirmOrder: (id: string) =>
    request.post<void>(`/orders/${id}/confirm`),

  // 开始运输
  startShipping: (id: string) =>
    request.post<void>(`/orders/${id}/start-shipping`),

  // 完成订单
  completeOrder: (id: string, params: { actualDeliveryTime: string; proof?: string }) =>
    request.post<void>(`/orders/${id}/complete`, params),

  // 获取订单轨迹
  getOrderTrack: (id: string) =>
    request.get<Location[]>(`/orders/${id}/track`),

  // 上传送达凭证
  uploadProof: (orderId: string, filePath: string) =>
    request.upload<{ url: string }>(`/orders/${orderId}/proof`, filePath)
}