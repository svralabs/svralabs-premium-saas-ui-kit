import React, { useState, useRef, useEffect } from 'react';
import styles from '../styles/components.module.css';

export default function Dropdown({ items, selected, onSelect, className = '', ...props }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className={[styles.dropdown, className].filter(Boolean).join(' ')} ref={dropdownRef} {...props}>
      <button
        className={styles['dropdown-button']}
        onClick={() => setIsOpen(!isOpen)}
      >
        {selected}
        <span className="material-symbols-outlined">
          {isOpen ? 'expand_less' : 'expand_more'}
        </span>
      </button>
      <div className={`${styles['dropdown-menu']} ${isOpen ? styles.show : ''}`}>
        {items.map((item, index) => (
          <div
            key={index}
            className={styles['dropdown-item']}
            onClick={() => {
              onSelect(item);
              setIsOpen(false);
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
