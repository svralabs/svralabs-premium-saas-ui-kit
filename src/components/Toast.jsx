import React, { useEffect } from 'react';
import styles from '../styles/components.module.css';

export default function Toast({ message, type = 'info', duration = 3000, onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const toastClasses = [
    styles.toast,
    styles[`toast-${type}`]
  ].join(' ');

  return (
    <div className={toastClasses}>
      <span className="material-symbols-outlined">
        {type === 'success' && 'check_circle'}
        {type === 'error' && 'error'}
        {type === 'info' && 'info'}
      </span>
      <span>{message}</span>
      <button onClick={onClose} className="ml-auto">
        <span className="material-symbols-outlined">close</span>
      </button>
    </div>
  );
}
