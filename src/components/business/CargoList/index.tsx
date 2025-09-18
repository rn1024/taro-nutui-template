import { FC, memo, useState } from 'react'
import { View, Text } from '@tarojs/components'
import { PullToRefresh, VirtualList, Skeleton } from '@nutui/nutui-react-taro'
import EmptyState from '@/components/common/EmptyState'
import OrderCard from '../OrderCard'
import './index.scss'

interface CargoListProps {
  data: any[]
  loading?: boolean
  error?: Error | null
  hasMore?: boolean
  onRefresh?: () => Promise<void>
  onLoadMore?: () => Promise<void>
  onItemClick?: (item: any) => void
}

/**
 * 货物列表组件
 * 支持下拉刷新、上拉加载、虚拟滚动
 */
const CargoList: FC<CargoListProps> = memo(({
  data = [],
  loading = false,
  error = null,
  hasMore = false,
  onRefresh,
  onLoadMore,
  onItemClick
}) => {
  const [refreshing, setRefreshing] = useState(false)
  const [loadingMore, setLoadingMore] = useState(false)

  const handleRefresh = async () => {
    if (!onRefresh || refreshing) return

    setRefreshing(true)
    try {
      await onRefresh()
    } finally {
      setRefreshing(false)
    }
  }

  const handleLoadMore = async () => {
    if (!onLoadMore || loadingMore || !hasMore) return

    setLoadingMore(true)
    try {
      await onLoadMore()
    } finally {
      setLoadingMore(false)
    }
  }

  const handleScroll = (e: any) => {
    const { scrollTop, scrollHeight, clientHeight } = e.detail
    // 距离底部小于 100px 时触发加载更多
    if (scrollHeight - scrollTop - clientHeight < 100) {
      handleLoadMore()
    }
  }

  // 渲染骨架屏
  if (loading && data.length === 0) {
    return (
      <View className="cargo-list cargo-list--loading">
        {[1, 2, 3].map((item) => (
          <Skeleton key={item} rows={3} title animated />
        ))}
      </View>
    )
  }

  // 渲染错误状态
  if (error && data.length === 0) {
    return (
      <View className="cargo-list cargo-list--error">
        <EmptyState
          type="error"
          buttonText="重新加载"
          onButtonClick={handleRefresh}
        />
      </View>
    )
  }

  // 渲染空状态
  if (data.length === 0) {
    return (
      <View className="cargo-list cargo-list--empty">
        <EmptyState
          type="empty"
          buttonText="刷新"
          onButtonClick={handleRefresh}
        />
      </View>
    )
  }

  // 虚拟列表项渲染
  const renderItem = (item: any, index: number) => {
    return (
      <View key={item.id || index} className="cargo-list__item">
        <OrderCard order={item} onClick={onItemClick} />
      </View>
    )
  }

  return (
    <PullToRefresh
      className="cargo-list"
      loading={refreshing}
      onRefresh={handleRefresh}
    >
      <View className="cargo-list__container" onScroll={handleScroll}>
        {/* 对于大量数据使用虚拟列表 */}
        {data.length > 50 ? (
          <VirtualList
            itemData={data}
            itemSize={200}
            itemCount={data.length}
            overscan={5}
          >
            {renderItem}
          </VirtualList>
        ) : (
          // 少量数据直接渲染
          <View className="cargo-list__content">
            {data.map((item, index) => renderItem(item, index))}
          </View>
        )}

        {/* 加载更多状态 */}
        {loadingMore && (
          <View className="cargo-list__loading-more">
            <Text>加载中...</Text>
          </View>
        )}

        {/* 没有更多数据 */}
        {!hasMore && data.length > 0 && (
          <View className="cargo-list__no-more">
            <Text>没有更多了</Text>
          </View>
        )}
      </View>
    </PullToRefresh>
  )
})

CargoList.displayName = 'CargoList'

export default CargoList