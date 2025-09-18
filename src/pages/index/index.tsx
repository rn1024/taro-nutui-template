import { View, Text, Button } from '@tarojs/components'
import Taro from '@tarojs/taro'

import { Component, PropsWithChildren } from 'react'
import './index.scss'

export default class Index extends Component<PropsWithChildren> {

  componentDidMount () {
    console.log('Index页面加载完成')
  }

  componentWillUnmount () { }

  componentDidShow () { }

  componentDidHide () { }

  handleClick = () => {
    Taro.showToast({
      title: '欢迎使用 Auto Cargo Taro!',
      icon: 'success'
    })
  }

  render () {
    return (
      <View className='index'>
        <View className='header'>
          <Text className='title'>Auto Cargo</Text>
          <Text className='subtitle'>基于 Taro 4.x 的多端应用</Text>
        </View>
        
        <View className='content'>
          <View className='welcome-card'>
            <Text className='welcome-title'>欢迎使用 Auto Cargo</Text>
            <Text className='welcome-desc'>
              这是一个基于 Taro 4.x + React + TypeScript 构建的跨平台应用
            </Text>
            <Button 
              className='welcome-btn' 
              type='primary'
              onClick={this.handleClick}
            >
              开始体验
            </Button>
          </View>
          
          <View className='features'>
            <Text className='features-title'>特性</Text>
            <View className='feature-item'>
              <Text className='feature-text'>📱 支持多端运行</Text>
            </View>
            <View className='feature-item'>
              <Text className='feature-text'>⚡ TypeScript 支持</Text>
            </View>
            <View className='feature-item'>
              <Text className='feature-text'>🎨 Less 样式预处理</Text>
            </View>
            <View className='feature-item'>
              <Text className='feature-text'>🔧 ESLint 代码规范</Text>
            </View>
          </View>
        </View>
      </View>
    )
  }
}