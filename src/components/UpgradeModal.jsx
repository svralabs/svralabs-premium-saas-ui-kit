import React from 'react';
import styles from '../styles/billing.module.css';
import PlanCard from './PlanCard';

export default function UpgradeModal({ isOpen, onClose, plans, currentPlan, onSelectPlan, onUpgrade }) {
  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <div className={styles.modalHeader}>
          <h2 className={styles.modalTitle}>Upgrade or Downgrade Plan</h2>
          <button className={styles.modalClose} onClick={onClose}>
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        <div className={styles.modalBody}>
          <div className={styles.planCardGrid}>
            {plans.map((plan) => (
              <PlanCard
                key={plan.id}
                plan={plan}
                isSelected={plan.id === currentPlan.id}
                onSelect={() => onSelectPlan(plan)}
              />
            ))}
          </div>
        </div>
        <div className={styles.modalFooter}>
          <button className={styles.modalButtonSecondary} onClick={onClose}>
            Cancel
          </button>
          <button className={styles.modalButtonPrimary} onClick={onUpgrade}>
            Upgrade
          </button>
        </div>
      </div>
    </div>
  );
}
