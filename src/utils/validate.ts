/**
 * 验证手机号
 * @param phone - 手机号
 * @returns 是否是有效的手机号
 */
export function isValidPhone(phone: string): boolean {
  return /^1[3-9]\d{9}$/.test(phone)
}

/**
 * 验证邮箱
 * @param email - 邮箱地址
 * @returns 是否是有效的邮箱
 */
export function isValidEmail(email: string): boolean {
  return /^[\w-]+(\.[\w-]+)*@[\w-]+(\.[\w-]+)+$/.test(email)
}

/**
 * 验证身份证号
 * @param idCard - 身份证号
 * @returns 是否是有效的身份证号
 */
export function isValidIdCard(idCard: string): boolean {
  const reg = /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/
  if (!reg.test(idCard)) {
    return false
  }

  // 18位身份证校验
  if (idCard.length === 18) {
    const weights = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2]
    const codes = '10X98765432'
    let sum = 0

    for (let i = 0; i < 17; i++) {
      sum += parseInt(idCard[i]) * weights[i]
    }

    const checkCode = codes[sum % 11]
    return idCard[17].toUpperCase() === checkCode
  }

  return true
}

/**
 * 验证车牌号
 * @param plateNumber - 车牌号
 * @returns 是否是有效的车牌号
 */
export function isValidPlateNumber(plateNumber: string): boolean {
  // 新能源车牌
  const newEnergyReg = /^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼使领][A-Z][A-HJ-NP-Z0-9]{4}[A-HJ-NP-Z0-9挂学警港澳]$/
  // 普通车牌
  const regularReg = /^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼使领][A-Z][A-HJ-NP-Z0-9]{5}[A-HJ-NP-Z0-9挂学警港澳]$/

  return regularReg.test(plateNumber) || newEnergyReg.test(plateNumber)
}

/**
 * 验证URL
 * @param url - URL地址
 * @returns 是否是有效的URL
 */
export function isValidUrl(url: string): boolean {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

/**
 * 验证金额（最多两位小数）
 * @param amount - 金额
 * @returns 是否是有效的金额
 */
export function isValidAmount(amount: string): boolean {
  return /^\d+(\.\d{1,2})?$/.test(amount) && parseFloat(amount) > 0
}

/**
 * 验证密码强度
 * @param password - 密码
 * @returns 密码强度等级 (0-4)
 */
export function getPasswordStrength(password: string): number {
  let strength = 0

  if (password.length >= 8) strength++
  if (password.length >= 12) strength++
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++
  if (/\d/.test(password)) strength++
  if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength++

  return Math.min(strength, 4)
}

/**
 * 验证是否为空
 * @param value - 值
 * @returns 是否为空
 */
export function isEmpty(value: any): boolean {
  if (value === null || value === undefined) return true
  if (typeof value === 'string') return value.trim() === ''
  if (Array.isArray(value)) return value.length === 0
  if (typeof value === 'object') return Object.keys(value).length === 0
  return false
}

/**
 * 验证是否是数字
 * @param value - 值
 * @returns 是否是数字
 */
export function isNumber(value: any): boolean {
  return !isNaN(parseFloat(value)) && isFinite(value)
}

/**
 * 验证是否是整数
 * @param value - 值
 * @returns 是否是整数
 */
export function isInteger(value: any): boolean {
  return Number.isInteger(Number(value))
}

/**
 * 验证是否在范围内
 * @param value - 值
 * @param min - 最小值
 * @param max - 最大值
 * @returns 是否在范围内
 */
export function isInRange(value: number, min: number, max: number): boolean {
  return value >= min && value <= max
}

/**
 * 验证字符串长度
 * @param str - 字符串
 * @param min - 最小长度
 * @param max - 最大长度
 * @returns 是否符合长度要求
 */
export function isValidLength(str: string, min: number, max: number): boolean {
  return str.length >= min && str.length <= max
}