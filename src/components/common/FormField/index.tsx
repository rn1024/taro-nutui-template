import { FC, memo } from 'react'
import { Cell, Input, InputProps } from '@nutui/nutui-react-taro'
import classNames from 'classnames'
import './index.scss'

interface FormFieldProps extends Omit<InputProps, 'onChange'> {
  label: string
  required?: boolean
  error?: string
  extra?: React.ReactNode
  onChange?: (value: string) => void
  onClick?: () => void
}

/**
 * 表单字段组件
 * 基于 NutUI Cell 和 Input 组件封装
 */
const FormField: FC<FormFieldProps> = memo(({
  label,
  required = false,
  error,
  extra,
  placeholder,
  value,
  type = 'text',
  disabled,
  readOnly,
  maxLength,
  onChange,
  onClick,
  className,
  ...restProps
}) => {
  const classes = classNames(
    'form-field',
    {
      'form-field--error': !!error,
      'form-field--disabled': disabled,
      'form-field--readonly': readOnly,
      'form-field--clickable': !!onClick
    },
    className
  )

  const handleChange = (val: string) => {
    onChange?.(val)
  }

  return (
    <div className={classes}>
      <Cell
        title={
          <span className="form-field__label">
            {required && <span className="form-field__required">*</span>}
            {label}
          </span>
        }
        onClick={onClick}
      >
        {onClick ? (
          <div className="form-field__value">
            {value || <span className="form-field__placeholder">{placeholder}</span>}
          </div>
        ) : (
          <Input
            className="form-field__input"
            value={value}
            placeholder={placeholder}
            type={type}
            disabled={disabled}
            readOnly={readOnly}
            maxLength={maxLength}
            onChange={handleChange}
            {...restProps}
          />
        )}
        {extra && <div className="form-field__extra">{extra}</div>}
      </Cell>
      {error && <div className="form-field__error">{error}</div>}
    </div>
  )
})

FormField.displayName = 'FormField'

export default FormField