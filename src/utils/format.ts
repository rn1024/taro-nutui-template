/**
 * 格式化价格
 * @param price - 价格数值
 * @param prefix - 货币前缀
 * @returns 格式化后的价格字符串
 */
export function formatPrice(price: number, prefix: string = '¥'): string {
  if (price < 0) {
    return `-${prefix}${Math.abs(price).toFixed(2)}`
  }
  return `${prefix}${price.toFixed(2)}`
}

/**
 * 格式化重量
 * @param weight - 重量（千克）
 * @returns 格式化后的重量字符串
 */
export function formatWeight(weight: number): string {
  if (weight >= 1000) {
    return `${(weight / 1000).toFixed(2)}t`
  }
  return `${weight}kg`
}

/**
 * 格式化距离
 * @param distance - 距离（米）
 * @returns 格式化后的距离字符串
 */
export function formatDistance(distance: number): string {
  if (distance >= 1000) {
    return `${(distance / 1000).toFixed(1)}km`
  }
  return `${distance}m`
}

/**
 * 格式化日期时间
 * @param date - 日期对象或时间戳
 * @param format - 格式字符串
 * @returns 格式化后的日期字符串
 */
export function formatDateTime(
  date: Date | number | string,
  format: string = 'YYYY-MM-DD HH:mm:ss'
): string {
  const d = new Date(date)

  if (isNaN(d.getTime())) {
    return '-'
  }

  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  const hours = String(d.getHours()).padStart(2, '0')
  const minutes = String(d.getMinutes()).padStart(2, '0')
  const seconds = String(d.getSeconds()).padStart(2, '0')

  return format
    .replace('YYYY', String(year))
    .replace('MM', month)
    .replace('DD', day)
    .replace('HH', hours)
    .replace('mm', minutes)
    .replace('ss', seconds)
}

/**
 * 格式化手机号
 * @param phone - 手机号
 * @returns 格式化后的手机号（隐藏中间4位）
 */
export function formatPhone(phone: string): string {
  if (!phone || phone.length !== 11) {
    return phone
  }
  return `${phone.slice(0, 3)}****${phone.slice(7)}`
}

/**
 * 格式化车牌号
 * @param plateNumber - 车牌号
 * @returns 格式化后的车牌号
 */
export function formatPlateNumber(plateNumber: string): string {
  if (!plateNumber || plateNumber.length < 7) {
    return plateNumber
  }
  return plateNumber.toUpperCase()
}

/**
 * 格式化订单号
 * @param orderNo - 订单号
 * @returns 格式化后的订单号
 */
export function formatOrderNo(orderNo: string): string {
  if (!orderNo || orderNo.length < 8) {
    return orderNo
  }
  // 每4位加一个空格
  return orderNo.replace(/(\w{4})/g, '$1 ').trim()
}

/**
 * 格式化文件大小
 * @param bytes - 字节数
 * @returns 格式化后的文件大小
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B'

  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))

  return `${(bytes / Math.pow(k, i)).toFixed(2)} ${sizes[i]}`
}

/**
 * 格式化百分比
 * @param value - 数值
 * @param total - 总数
 * @param decimals - 小数位数
 * @returns 格式化后的百分比
 */
export function formatPercent(value: number, total: number, decimals: number = 2): string {
  if (total === 0) return '0%'
  return `${((value / total) * 100).toFixed(decimals)}%`
}

/**
 * 格式化倒计时
 * @param seconds - 秒数
 * @returns 格式化后的倒计时字符串
 */
export function formatCountdown(seconds: number): string {
  const days = Math.floor(seconds / 86400)
  const hours = Math.floor((seconds % 86400) / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const secs = seconds % 60

  if (days > 0) {
    return `${days}天${hours}小时${minutes}分`
  }
  if (hours > 0) {
    return `${hours}小时${minutes}分${secs}秒`
  }
  if (minutes > 0) {
    return `${minutes}分${secs}秒`
  }
  return `${secs}秒`
}