import { FC, memo } from 'react'
import { Button, ButtonProps } from '@nutui/nutui-react-taro'
import { Loading } from '@nutui/nutui-react-taro'
import classNames from 'classnames'
import './index.scss'

interface NutButtonProps extends Omit<ButtonProps, 'loading'> {
  loading?: boolean
  loadingText?: string
  block?: boolean
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost'
  children?: React.ReactNode
  onClick?: () => void | Promise<void>
}

/**
 * 基于 NutUI Button 的增强按钮组件
 * 提供统一的样式和行为
 */
const NutButton: FC<NutButtonProps> = memo(({
  variant = 'primary',
  loading = false,
  loadingText = '加载中...',
  block = false,
  disabled,
  className,
  children,
  onClick,
  ...restProps
}) => {
  const classes = classNames(
    'nut-button-wrapper',
    {
      'nut-button-wrapper--block': block,
    },
    className
  )

  // 映射 variant 到 NutUI 的 type
  const getButtonType = (): ButtonProps['type'] => {
    switch (variant) {
      case 'primary':
        return 'primary'
      case 'secondary':
        return 'default'
      case 'danger':
        return 'danger'
      case 'ghost':
        return 'default'
      default:
        return 'primary'
    }
  }

  const handleClick = async () => {
    if (!onClick || loading || disabled) return
    try {
      await onClick()
    } catch (error) {
      console.error('Button click error:', error)
    }
  }

  return (
    <div className={classes}>
      <Button
        type={getButtonType()}
        plain={variant === 'ghost'}
        disabled={disabled || loading}
        onClick={handleClick}
        {...restProps}
      >
        {loading ? (
          <>
            <Loading className="nut-button-loading" />
            <span className="nut-button-loading-text">{loadingText}</span>
          </>
        ) : (
          children
        )}
      </Button>
    </div>
  )
})

NutButton.displayName = 'NutButton'

export default NutButton