import { FC, memo } from 'react'
import { View, Text } from '@tarojs/components'
import { Empty } from '@nutui/nutui-react-taro'
import NutButton from '../NutButton'
import './index.scss'

interface EmptyStateProps {
  type?: 'empty' | 'error' | 'network' | 'search'
  title?: string
  description?: string
  image?: string
  buttonText?: string
  onButtonClick?: () => void
  className?: string
}

const defaultMessages = {
  empty: {
    title: '暂无数据',
    description: '暂时没有相关数据'
  },
  error: {
    title: '加载失败',
    description: '数据加载失败，请重试'
  },
  network: {
    title: '网络错误',
    description: '网络连接失败，请检查网络设置'
  },
  search: {
    title: '无搜索结果',
    description: '未找到相关内容，换个关键词试试'
  }
}

/**
 * 空状态组件
 * 用于展示无数据、错误、网络异常等状态
 */
const EmptyState: FC<EmptyStateProps> = memo(({
  type = 'empty',
  title,
  description,
  image,
  buttonText,
  onButtonClick,
  className
}) => {
  const defaultMsg = defaultMessages[type]
  const displayTitle = title || defaultMsg.title
  const displayDescription = description || defaultMsg.description

  return (
    <View className={`empty-state empty-state--${type} ${className || ''}`}>
      <Empty
        image={image}
        imageSize={200}
        description={
          <View className="empty-state__content">
            <Text className="empty-state__title">{displayTitle}</Text>
            <Text className="empty-state__description">{displayDescription}</Text>
          </View>
        }
      />
      {buttonText && (
        <View className="empty-state__action">
          <NutButton variant="primary" onClick={onButtonClick}>
            {buttonText}
          </NutButton>
        </View>
      )}
    </View>
  )
})

EmptyState.displayName = 'EmptyState'

export default EmptyState