import React from 'react';
import styles from '../styles/components.module.css';

export default function Input({
  type = 'text',
  placeholder = '',
  value,
  onChange,
  error = false,
  className = '',
  ...props
}) {
  const inputClasses = [
    styles.input,
    error ? styles['input-error'] : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={inputClasses}
      {...props}
    />
  );
}
