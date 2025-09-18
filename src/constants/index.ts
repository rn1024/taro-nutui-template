// API 相关常量
export const API_ENDPOINTS = {
  // 认证相关
  AUTH: {
    LOGIN: '/auth/login',
    WECHAT_LOGIN: '/auth/wechat-login',
    SEND_CODE: '/auth/send-code',
    LOGOUT: '/auth/logout'
  },
  // 用户相关
  USER: {
    INFO: '/user/info',
    UPDATE: '/user/update',
    AVATAR: '/user/avatar'
  },
  // 订单相关
  ORDER: {
    LIST: '/orders',
    DETAIL: '/orders/:id',
    CREATE: '/orders',
    UPDATE: '/orders/:id',
    CANCEL: '/orders/:id/cancel',
    CONFIRM: '/orders/:id/confirm',
    TRACK: '/orders/:id/track'
  },
  // 货物相关
  CARGO: {
    LIST: '/cargos',
    DETAIL: '/cargos/:id',
    TYPES: '/cargos/types'
  },
  // 车辆相关
  VEHICLE: {
    LIST: '/vehicles',
    DETAIL: '/vehicles/:id',
    TYPES: '/vehicles/types'
  }
} as const

// 订单状态
export const ORDER_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  SHIPPING: 'shipping',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled'
} as const

export const ORDER_STATUS_TEXT = {
  [ORDER_STATUS.PENDING]: '待确认',
  [ORDER_STATUS.CONFIRMED]: '已确认',
  [ORDER_STATUS.SHIPPING]: '运输中',
  [ORDER_STATUS.DELIVERED]: '已送达',
  [ORDER_STATUS.CANCELLED]: '已取消'
} as const

export const ORDER_STATUS_COLOR = {
  [ORDER_STATUS.PENDING]: '#ff9500',
  [ORDER_STATUS.CONFIRMED]: '#1890ff',
  [ORDER_STATUS.SHIPPING]: '#52c41a',
  [ORDER_STATUS.DELIVERED]: '#87d068',
  [ORDER_STATUS.CANCELLED]: '#f5222d'
} as const

// 货物类型
export const CARGO_TYPE = {
  STANDARD: 'standard',
  FRAGILE: 'fragile',
  DANGEROUS: 'dangerous',
  REFRIGERATED: 'refrigerated'
} as const

export const CARGO_TYPE_TEXT = {
  [CARGO_TYPE.STANDARD]: '标准货物',
  [CARGO_TYPE.FRAGILE]: '易碎品',
  [CARGO_TYPE.DANGEROUS]: '危险品',
  [CARGO_TYPE.REFRIGERATED]: '冷藏品'
} as const

// 用户角色
export const USER_ROLE = {
  DRIVER: 'driver',
  SHIPPER: 'shipper',
  ADMIN: 'admin'
} as const

export const USER_ROLE_TEXT = {
  [USER_ROLE.DRIVER]: '司机',
  [USER_ROLE.SHIPPER]: '货主',
  [USER_ROLE.ADMIN]: '管理员'
} as const

// 分页配置
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: [10, 20, 50, 100]
} as const

// 上传配置
export const UPLOAD = {
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
  IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
  FILE_TYPES: ['application/pdf', 'application/msword', 'application/vnd.ms-excel']
} as const

// 表单验证规则
export const VALIDATION_RULES = {
  PHONE: /^1[3-9]\d{9}$/,
  EMAIL: /^[\w-]+(\.[\w-]+)*@[\w-]+(\.[\w-]+)+$/,
  ID_CARD: /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/,
  PLATE_NUMBER: /^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼使领][A-Z][A-HJ-NP-Z0-9]{5}[A-HJ-NP-Z0-9挂学警港澳]$/,
  PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/
} as const

// 错误码
export const ERROR_CODE = {
  SUCCESS: 0,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  SERVER_ERROR: 500,
  NETWORK_ERROR: -1
} as const

export const ERROR_MESSAGE = {
  [ERROR_CODE.UNAUTHORIZED]: '未授权，请登录',
  [ERROR_CODE.FORBIDDEN]: '无权限访问',
  [ERROR_CODE.NOT_FOUND]: '资源不存在',
  [ERROR_CODE.SERVER_ERROR]: '服务器错误',
  [ERROR_CODE.NETWORK_ERROR]: '网络连接失败'
} as const

// 时间格式
export const DATE_FORMAT = {
  DATE: 'YYYY-MM-DD',
  TIME: 'HH:mm:ss',
  DATETIME: 'YYYY-MM-DD HH:mm:ss',
  MONTH: 'YYYY-MM',
  YEAR: 'YYYY'
} as const

// 地图配置
export const MAP_CONFIG = {
  DEFAULT_ZOOM: 15,
  MAX_ZOOM: 20,
  MIN_ZOOM: 5,
  DEFAULT_CENTER: {
    latitude: 39.9042,
    longitude: 116.4074
  }
} as const

// 缓存键名
export const CACHE_KEYS = {
  USER: 'user',
  TOKEN: 'token',
  LOCATION: 'location',
  SEARCH_HISTORY: 'search_history',
  DRAFT_ORDER: 'draft_order'
} as const

// 事件名称
export const EVENT_NAMES = {
  LOGIN_SUCCESS: 'login:success',
  LOGOUT: 'logout',
  ORDER_UPDATE: 'order:update',
  LOCATION_UPDATE: 'location:update',
  MESSAGE_RECEIVED: 'message:received'
} as const