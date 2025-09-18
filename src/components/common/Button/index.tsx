import { FC, memo } from 'react'
import { Button as TaroButton, ButtonProps as TaroButtonProps } from '@tarojs/components'
import classNames from 'classnames'
import './index.scss'

interface ButtonProps extends TaroButtonProps {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost'
  block?: boolean
  loading?: boolean
}

const Button: FC<ButtonProps> = memo(({
  variant = 'primary',
  block = false,
  loading = false,
  className,
  children,
  disabled,
  ...restProps
}) => {
  const classes = classNames(
    'custom-button',
    `custom-button--${variant}`,
    {
      'custom-button--block': block,
      'custom-button--loading': loading,
      'custom-button--disabled': disabled || loading
    },
    className
  )

  return (
    <TaroButton
      className={classes}
      disabled={disabled || loading}
      {...restProps}
    >
      {loading && <span className="custom-button__spinner" />}
      {children}
    </TaroButton>
  )
})

Button.displayName = 'Button'

export default Button