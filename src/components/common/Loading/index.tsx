import { FC, memo } from 'react'
import { View, Text } from '@tarojs/components'
import './index.scss'

interface LoadingProps {
  size?: 'small' | 'medium' | 'large'
  color?: string
  text?: string
  fullScreen?: boolean
}

const Loading: FC<LoadingProps> = memo(({
  size = 'medium',
  color = '#1890ff',
  text,
  fullScreen = false
}) => {
  const content = (
    <View className={`loading loading--${size}`}>
      <View className="loading__spinner" style={{ borderTopColor: color }}>
        <View className="loading__dot" style={{ backgroundColor: color }} />
      </View>
      {text && <Text className="loading__text">{text}</Text>}
    </View>
  )

  if (fullScreen) {
    return (
      <View className="loading-overlay">
        {content}
      </View>
    )
  }

  return content
})

Loading.displayName = 'Loading'

export default Loading