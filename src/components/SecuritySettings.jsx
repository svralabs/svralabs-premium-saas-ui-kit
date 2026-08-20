import React from 'react';
import styles from '../styles/settings.module.css';

const SecuritySettings = () => {
  const securityItems = [
    {
      title: 'Change Password',
      description: 'Ensure your account is using a strong password.',
      action: 'Change'
    },
    {
      title: 'Two-Factor Authentication',
      description: 'Add an extra layer of security to your account.',
      action: 'Enable'
    },
    {
      title: 'Login Activity',
      description: 'View and manage your recent login activity.',
      action: 'View'
    },
    {
      title: 'Connected Devices',
      description: 'Manage devices that are currently connected to your account.',
      action: 'Manage'
    }
  ];

  return (
    <div className={styles.securitySettings}>
      {securityItems.map((item, index) => (
        <div key={index} className={styles.securityItem}>
          <h3 className={styles.securityTitle}>{item.title}</h3>
          <p className={styles.securityDescription}>{item.description}</p>
          <span className={styles.securityAction}>{item.action}</span>
        </div>
      ))}
    </div>
  );
};

export default SecuritySettings;
