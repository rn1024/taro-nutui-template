import Taro from '@tarojs/taro'

import { render, screen, fireEvent } from '@testing-library/react'

import Index from '../pages/index/index'

// Mock Taro
jest.mock('@tarojs/taro')

describe('Index Page', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should render the main title correctly', () => {
    render(<Index />)
    const title = screen.getByText('Auto Cargo')
    expect(title).toBeInTheDocument()
  })

  it('should render the subtitle correctly', () => {
    render(<Index />)
    const subtitle = screen.getByText('基于 Taro 4.x 的多端应用')
    expect(subtitle).toBeInTheDocument()
  })

  it('should render the welcome card', () => {
    render(<Index />)
    const welcomeTitle = screen.getByText('欢迎使用 Auto Cargo')
    const welcomeDesc = screen.getByText(/这是一个基于 Taro 4.x/)

    expect(welcomeTitle).toBeInTheDocument()
    expect(welcomeDesc).toBeInTheDocument()
  })

  it('should render all feature items', () => {
    render(<Index />)

    const features = [
      '📱 支持多端运行',
      '⚡ TypeScript 支持',
      '🎨 Less 样式预处理',
      '🔧 ESLint 代码规范'
    ]

    features.forEach(feature => {
      const element = screen.getByText(feature)
      expect(element).toBeInTheDocument()
    })
  })

  it('should show toast when clicking the button', () => {
    render(<Index />)

    const button = screen.getByText('开始体验')
    fireEvent.click(button)

    expect(Taro.showToast).toHaveBeenCalledWith({
      title: '欢迎使用 Auto Cargo Taro!',
      icon: 'success'
    })
  })

  it('should call console.log on component mount', () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation()

    render(<Index />)

    expect(consoleSpy).toHaveBeenCalledWith('Index页面加载完成')

    consoleSpy.mockRestore()
  })
})