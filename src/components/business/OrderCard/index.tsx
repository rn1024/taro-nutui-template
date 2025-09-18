import { FC, memo } from 'react'
import { View, Text } from '@tarojs/components'
import { Cell, Tag, Price } from '@nutui/nutui-react-taro'
import { Right, Location } from '@nutui/icons-react-taro'
import { ORDER_STATUS_TEXT, ORDER_STATUS_COLOR } from '@/constants'
import { formatDateTime, formatDistance } from '@/utils/format'
import './index.scss'

interface OrderData {
  id: string
  orderNo: string
  cargoName: string
  weight: number
  status: 'pending' | 'confirmed' | 'shipping' | 'delivered' | 'cancelled'
  freight: number
  distance: number
  startLocation: {
    address: string
    name?: string
  }
  endLocation: {
    address: string
    name?: string
  }
  expectedDeliveryTime: string
  createTime: string
}

interface OrderCardProps {
  order: OrderData
  onClick?: (order: OrderData) => void
}

/**
 * 订单卡片组件
 * 展示订单的核心信息
 */
const OrderCard: FC<OrderCardProps> = memo(({ order, onClick }) => {
  const handleClick = () => {
    onClick?.(order)
  }

  const statusColor = ORDER_STATUS_COLOR[order.status]
  const statusText = ORDER_STATUS_TEXT[order.status]

  return (
    <View className="order-card" onClick={handleClick}>
      <View className="order-card__header">
        <View className="order-card__header-left">
          <Text className="order-card__no">订单号: {order.orderNo}</Text>
          <Text className="order-card__time">
            {formatDateTime(order.createTime, 'MM-DD HH:mm')}
          </Text>
        </View>
        <Tag color={statusColor} plain>
          {statusText}
        </Tag>
      </View>

      <Cell className="order-card__content">
        <View className="order-card__cargo">
          <Text className="order-card__cargo-name">{order.cargoName}</Text>
          <View className="order-card__cargo-info">
            <Tag plain size="small">
              {order.weight}kg
            </Tag>
            <Text className="order-card__distance">
              {formatDistance(order.distance * 1000)}
            </Text>
          </View>
        </View>
      </Cell>

      <View className="order-card__locations">
        <View className="order-card__location">
          <View className="order-card__location-icon order-card__location-icon--start">
            <Location size={16} />
          </View>
          <View className="order-card__location-info">
            <Text className="order-card__location-label">起点</Text>
            <Text className="order-card__location-address text-truncate">
              {order.startLocation.name || order.startLocation.address}
            </Text>
          </View>
        </View>

        <View className="order-card__location">
          <View className="order-card__location-icon order-card__location-icon--end">
            <Location size={16} />
          </View>
          <View className="order-card__location-info">
            <Text className="order-card__location-label">终点</Text>
            <Text className="order-card__location-address text-truncate">
              {order.endLocation.name || order.endLocation.address}
            </Text>
          </View>
        </View>
      </View>

      <View className="order-card__footer">
        <View className="order-card__delivery">
          <Text className="order-card__delivery-label">预计送达</Text>
          <Text className="order-card__delivery-time">
            {formatDateTime(order.expectedDeliveryTime, 'MM-DD HH:mm')}
          </Text>
        </View>
        <View className="order-card__price">
          <Text className="order-card__price-label">运费</Text>
          <Price price={order.freight} size="large" thousands />
        </View>
      </View>

      <View className="order-card__arrow">
        <Right size={16} color="#999" />
      </View>
    </View>
  )
})

OrderCard.displayName = 'OrderCard'

export default OrderCard