// Jest setup file for Taro testing
import '@testing-library/jest-dom'

// Mock Taro APIs
jest.mock('@tarojs/taro', () => ({
  ...jest.requireActual('@tarojs/taro'),
  showToast: jest.fn(),
  showLoading: jest.fn(),
  hideLoading: jest.fn(),
  showModal: jest.fn(),
  navigateTo: jest.fn(),
  navigateBack: jest.fn(),
  redirectTo: jest.fn(),
  switchTab: jest.fn(),
  reLaunch: jest.fn(),
  getStorageSync: jest.fn(),
  setStorageSync: jest.fn(),
  removeStorageSync: jest.fn(),
  clearStorageSync: jest.fn(),
  request: jest.fn(),
  uploadFile: jest.fn(),
  downloadFile: jest.fn(),
  connectSocket: jest.fn(),
  onSocketOpen: jest.fn(),
  onSocketError: jest.fn(),
  sendSocketMessage: jest.fn(),
  onSocketMessage: jest.fn(),
  closeSocket: jest.fn(),
  onSocketClose: jest.fn(),
  getSystemInfoSync: jest.fn(() => ({
    brand: 'test',
    model: 'test',
    system: 'test',
    platform: 'test'
  })),
  getSystemInfo: jest.fn(),
  canIUse: jest.fn(() => true),
  getEnv: jest.fn(() => 'WEB'),
  initPxTransform: jest.fn(),
  pxTransform: jest.fn((size) => size),
  defineAppConfig: (config) => config,
  definePageConfig: (config) => config,
}))

// Setup global test environment
global.window = global.window || {}
global.document = global.document || {}