import React from 'react';
import styles from '../styles/components.module.css';

export default function Modal({ children, isOpen, onClose, className = '', ...props }) {
  if (!isOpen) return null;

  return (
    <div className={styles['modal-overlay']} onClick={onClose}>
      <div
        className={[styles['modal-content'], className].filter(Boolean).join(' ')}
        onClick={(e) => e.stopPropagation()}
        {...props}
      >
        {children}
      </div>
    </div>
  );
}
