import { forwardRef, useState, useId } from 'react';
import type { ChangeEvent } from 'react';
import type { IInput } from '../../../types/types';
import styles from './Input.module.css';

export const Input = forwardRef<HTMLInputElement, IInput>(({
  title,
  placeholder = '',
  onChange,
  className = '',
  value: externalValue,
  type = 'text',
  disabled = false,
  readOnly = false,
  onClick,
}: IInput, ref) => {
  const [internalValue, setInternalValue] = useState('');
  const isControlled = externalValue !== undefined;
  const value = isControlled ? externalValue : internalValue;

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;

    if (isControlled) {
      setInternalValue(newValue);
    }

    onChange?.(newValue);
  };

  const inputId = useId();

  return (
    <div   ref={ref} className={`${styles.inputContainer} ${className}`}>
      {title && (
        <label htmlFor={inputId} className={styles.label}>
          {title}
        </label>
      )}
      <input
        id={inputId}
        type={type}
        className={`${styles.input} ${disabled ? styles.inputDisabled : ''} ${readOnly ? styles.inputReadOnly : ''}`}
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        onClick={onClick}
        disabled={disabled}
        readOnly={readOnly}
        aria-label={title || placeholder}
      />
    </div>
  );
})

Input.displayName = 'Input';
