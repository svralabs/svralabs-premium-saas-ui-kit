import React from 'react';
import styles from '../styles/components.module.css';

export default function Button({
  children,
  size = 'md',
  color = 'primary',
  disabled = false,
  onClick,
  className = '',
  ...props
}) {
  const buttonClasses = [
    styles.button,
    styles[`button-${size}`],
    styles[`button-${color}`],
    disabled ? styles['button-disabled'] : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <button
      className={buttonClasses}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
}
