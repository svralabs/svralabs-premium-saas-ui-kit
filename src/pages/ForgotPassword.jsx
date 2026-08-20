import React from 'react';
import { Link } from 'react-router-dom';
import styles from '../styles/auth.module.css';

export default function ForgotPassword() {
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Forgot password form submitted');
  };

  return (
    <div className={styles.authContainer}>
      <form className={styles.authForm} onSubmit={handleSubmit}>
        <h1 className={styles.authTitle}>Forgot password</h1>
        <p className={styles.authSubtitle}>Enter your email address to reset your password</p>

        <input
          type="email"
          className={styles.authInput}
          placeholder="Email address"
          required
        />

        <button type="submit" className={styles.authButton}>Reset password</button>

        <Link to="/login" className={styles.authLink}>Back to sign in</Link>
      </form>
    </div>
  );
}
