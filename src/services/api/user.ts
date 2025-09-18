import request from '../request'

// 用户相关类型定义
export interface User {
  id: string
  name: string
  phone: string
  avatar?: string
  role: 'driver' | 'shipper' | 'admin'
  createTime: string
  updateTime: string
}

export interface LoginParams {
  phone: string
  code: string
}

export interface WechatLoginParams {
  code: string
  encryptedData: string
  iv: string
}

export interface UpdateUserParams {
  name?: string
  avatar?: string
}

export const userApi = {
  // 手机号登录
  login: (params: LoginParams) =>
    request.post<{ token: string; user: User }>('/auth/login', params),

  // 微信登录
  wechatLogin: (params: WechatLoginParams) =>
    request.post<{ token: string; user: User }>('/auth/wechat-login', params),

  // 发送验证码
  sendCode: (phone: string) =>
    request.post<void>('/auth/send-code', { phone }),

  // 获取当前用户信息
  getUserInfo: () =>
    request.get<User>('/user/info'),

  // 更新用户信息
  updateUserInfo: (params: UpdateUserParams) =>
    request.put<User>('/user/info', params),

  // 上传头像
  uploadAvatar: (filePath: string) =>
    request.upload<{ url: string }>('/user/avatar', filePath),

  // 登出
  logout: () =>
    request.post<void>('/auth/logout')
}