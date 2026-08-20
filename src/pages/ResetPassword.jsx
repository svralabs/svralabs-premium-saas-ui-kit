import React from 'react';
import { Link } from 'react-router-dom';
import styles from '../styles/auth.module.css';

export default function ResetPassword() {
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Reset password form submitted');
  };

  return (
    <div className={styles.authContainer}>
      <form className={styles.authForm} onSubmit={handleSubmit}>
        <h1 className={styles.authTitle}>Reset password</h1>
        <p className={styles.authSubtitle}>Enter your new password</p>

        <input
          type="password"
          className={styles.authInput}
          placeholder="New password"
          required
        />
        <input
          type="password"
          className={styles.authInput}
          placeholder="Confirm new password"
          required
        />

        <button type="submit" className={styles.authButton}>Reset password</button>

        <Link to="/login" className={styles.authLink}>Back to sign in</Link>
      </form>
    </div>
  );
}
