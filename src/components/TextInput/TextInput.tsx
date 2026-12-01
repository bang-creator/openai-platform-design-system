import React, { useState } from 'react';
import { Icon } from '../../icons/Icon';
import { cn } from '../../primitives/cn';

export interface TextInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  size?: 'md' | 'sm';
  pill?: boolean;
  block?: boolean;
  clearable?: boolean;
  passwordToggle?: boolean;
  invalid?: boolean;
  label?: string;
  helperText?: string;
  errorText?: string;
  onClear?: () => void;
}

export const TextInput = React.forwardRef<HTMLInputElement, TextInputProps>(function TextInput(
  {
    size = 'md',
    pill = false,
    block = false,
    clearable = false,
    passwordToggle = false,
    invalid = false,
    label,
    helperText,
    errorText,
    value,
    defaultValue,
    type = 'text',
    disabled = false,
    readOnly = false,
    className,
    onChange,
    onClear,
    ...rest
  },
  ref
) {
  const [internalVal, setInternalVal] = useState(String(defaultValue ?? ''));
  const [showPassword, setShowPassword] = useState(false);

  const isControlled = value !== undefined;
  const currentVal = isControlled ? String(value) : internalVal;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) setInternalVal(e.target.value);
    onChange?.(e);
  };

  const handleClear = () => {
    if (disabled || readOnly) return;
    if (!isControlled) setInternalVal('');
    onClear?.();
  };

  const inputType = passwordToggle ? (showPassword ? 'text' : 'password') : type;

  const inputEl = (
    <input
      ref={ref}
      type={inputType}
      value={currentVal}
      disabled={disabled}
      readOnly={readOnly}
      aria-invalid={invalid ? 'true' : rest['aria-invalid']}
      className={cn(
        'ds-input',
        size === 'sm' && 'ds-input--sm',
        pill && 'ds-input--pill',
        block && 'ds-input--block',
        !clearable && !passwordToggle && className
      )}
      onChange={handleChange}
      {...rest}
    />
  );

  const control =
    clearable || passwordToggle ? (
      <div
        className={cn('ds-input-wrap', block && 'ds-input-wrap--block', className)}
        data-ds-clearable={clearable ? '' : undefined}
        data-ds-password-wrap={passwordToggle ? '' : undefined}
        data-disabled={disabled ? 'true' : undefined}
      >
        {inputEl}
        {clearable ? (
          <button
            type="button"
            className="ds-clear-btn"
            aria-label="Clear input"
            disabled={disabled}
            hidden={!currentVal || readOnly}
            onClick={handleClear}
          >
            <Icon name="close" size={12} />
          </button>
        ) : null}
        {passwordToggle ? (
          <button
            type="button"
            className="ds-password-toggle"
            data-visible={showPassword ? 'true' : undefined}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            aria-pressed={showPassword ? 'true' : 'false'}
            disabled={disabled}
            onClick={() => !disabled && setShowPassword((prev) => !prev)}
          >
            <Icon name="visibility" size={14} className="ds-password-toggle__show" />
            <Icon name="visibilityOff" size={14} className="ds-password-toggle__hide" />
          </button>
        ) : null}
      </div>
    ) : (
      inputEl
    );

  if (!label && !helperText && !errorText) return control;

  return (
    <label>
      {label ? <span className="ds-label">{label}</span> : null}
      {control}
      {helperText ? <span className="ds-field-helper">{helperText}</span> : null}
      {errorText ? <span className="ds-field-error">{errorText}</span> : null}
    </label>
  );
});

export interface InputGroupProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix'> {
  size?: 'md' | 'sm';
  block?: boolean;
  invalid?: boolean;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  unit?: React.ReactNode;
  action?: React.ReactNode;
  label?: string;
  helperText?: string;
  errorText?: string;
}

export const InputGroup = React.forwardRef<HTMLInputElement, InputGroupProps>(function InputGroup(
  {
    size = 'md',
    block = false,
    invalid = false,
    prefix,
    suffix,
    unit,
    action,
    label,
    helperText,
    errorText,
    disabled = false,
    className,
    ...rest
  },
  ref
) {
  const group = (
    <div
      className={cn(
        'ds-input-group',
        size === 'sm' && 'ds-input-group--sm',
        block && 'ds-input-group--block',
        className
      )}
      data-invalid={invalid ? 'true' : undefined}
      data-disabled={disabled ? 'true' : undefined}
    >
      {prefix ? <span className="ds-input-group__prefix">{prefix}</span> : null}
      <input
        ref={ref}
        className="ds-input"
        disabled={disabled}
        aria-invalid={invalid ? 'true' : rest['aria-invalid']}
        {...rest}
      />
      {suffix ? <span className="ds-input-group__suffix">{suffix}</span> : null}
      {unit ? <span className="ds-input-group__unit">{unit}</span> : null}
      {action}
    </div>
  );

  if (!label && !helperText && !errorText) return group;

  return (
    <label>
      {label ? <span className="ds-label">{label}</span> : null}
      {group}
      {helperText ? <span className="ds-field-helper">{helperText}</span> : null}
      {errorText ? <span className="ds-field-error">{errorText}</span> : null}
    </label>
  );
});

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  block?: boolean;
  invalid?: boolean;
  label?: string;
  helperText?: string;
  errorText?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { block = false, invalid = false, label, helperText, errorText, className, ...rest },
  ref
) {
  const area = (
    <textarea
      ref={ref}
      aria-invalid={invalid ? 'true' : rest['aria-invalid']}
      className={cn(
        'ds-textarea ds-input--multiline',
        block && 'ds-textarea--block ds-input--multiline--block',
        className
      )}
      {...rest}
    />
  );

  if (!label && !helperText && !errorText) return area;

  return (
    <label>
      {label ? <span className="ds-label">{label}</span> : null}
      {area}
      {helperText ? <span className="ds-field-helper">{helperText}</span> : null}
      {errorText ? <span className="ds-field-error">{errorText}</span> : null}
    </label>
  );
});
