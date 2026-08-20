import React from 'react';
import styles from '../styles/billing.module.css';

export default function PlanCard({ plan, isSelected, onSelect }) {
  return (
    <div className={`${styles.planCard} ${isSelected ? styles.planCardSelected : ''}`}>
      <div className={styles.planHeader}>
        <h3 className={styles.planTitle}>{plan.name}</h3>
        <span className={styles.planPrice}>${plan.price}/mo</span>
      </div>
      <p className={styles.planDescription}>{plan.description}</p>
      <div className={styles.planFeatures}>
        {plan.features.map((feature, index) => (
          <div key={index} className={styles.planFeature}>
            <span className={`material-symbols-outlined ${styles.planFeatureIcon}`}>check</span>
            <span>{feature}</span>
          </div>
        ))}
      </div>
      <button
        className={`${styles.planCardButton} ${isSelected ? styles.planCardButtonSelected : ''}`}
        onClick={onSelect}
      >
        {isSelected ? 'Current Plan' : 'Select Plan'}
      </button>
    </div>
  );
}
