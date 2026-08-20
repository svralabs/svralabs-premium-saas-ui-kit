import React from 'react';
import styles from '../styles/components.module.css';

export default function Card({ children, className = '', ...props }) {
  const cardClasses = [styles.card, className].filter(Boolean).join(' ');

  return (
    <div className={cardClasses} {...props}>
      {children}
    </div>
  );
}
