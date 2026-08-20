import React, { useState } from 'react';
import styles from '../styles/billing.module.css';
import PlanCard from '../components/PlanCard';
import InvoiceTable from '../components/InvoiceTable';
import UpgradeModal from '../components/UpgradeModal';

const plans = [
  {
    id: 1,
    name: 'Basic',
    price: 9,
    description: 'For individuals and small teams',
    features: ['10 projects', '5 GB storage', 'Basic support'],
  },
  {
    id: 2,
    name: 'Pro',
    price: 19,
    description: 'For growing businesses',
    features: ['50 projects', '50 GB storage', 'Priority support'],
  },
  {
    id: 3,
    name: 'Enterprise',
    price: 49,
    description: 'For large organizations',
    features: ['Unlimited projects', '500 GB storage', '24/7 support'],
  },
];

const invoices = [
  {
    date: 'Jan 1, 2023',
    amount: 19,
    status: 'Paid',
    downloadUrl: '/invoices/invoice-1.pdf',
  },
  {
    date: 'Feb 1, 2023',
    amount: 19,
    status: 'Paid',
    downloadUrl: '/invoices/invoice-2.pdf',
  },
  {
    date: 'Mar 1, 2023',
    amount: 19,
    status: 'Pending',
    downloadUrl: '/invoices/invoice-3.pdf',
  },
];

export default function Billing() {
  const [currentPlan, setCurrentPlan] = useState(plans[1]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(currentPlan);

  const handleUpgrade = () => {
    setCurrentPlan(selectedPlan);
    setIsModalOpen(false);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Billing</h1>
          <p className={styles.subtitle}>Manage your subscription and payment methods</p>
        </div>
        <button
          className="bg-green-500 text-white px-4 py-2 rounded-md font-medium"
          onClick={() => setIsModalOpen(true)}
        >
          Upgrade Plan
        </button>
      </div>

      <div className={styles.planCard}>
        <div className={styles.planHeader}>
          <h2 className={styles.planTitle}>Current Plan</h2>
          <span className={styles.planPrice}>${currentPlan.price}/mo</span>
        </div>
        <p className={styles.planDescription}>{currentPlan.description}</p>
        <div className={styles.planFeatures}>
          {currentPlan.features.map((feature, index) => (
            <div key={index} className={styles.planFeature}>
              <span className={`material-symbols-outlined ${styles.planFeatureIcon}`}>check</span>
              <span>{feature}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.paymentMethod}>
        <div className={styles.paymentMethodHeader}>
          <h2 className={styles.paymentMethodTitle}>Payment Method</h2>
          <button className="text-green-500 font-medium">Edit</button>
        </div>
        <div className={styles.paymentMethodCard}>
          <span className={`material-symbols-outlined ${styles.paymentMethodIcon}`}>credit_card</span>
          <div className={styles.paymentMethodDetails}>
            <p className={styles.paymentMethodNumber}>**** **** **** 1234</p>
            <p className={styles.paymentMethodExpiry}>Expires 12/24</p>
          </div>
        </div>
      </div>

      <h2 className="text-xl font-semibold mb-4">Invoice History</h2>
      <InvoiceTable invoices={invoices} />

      <UpgradeModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        plans={plans}
        currentPlan={currentPlan}
        onSelectPlan={setSelectedPlan}
        onUpgrade={handleUpgrade}
      />
    </div>
  );
}
