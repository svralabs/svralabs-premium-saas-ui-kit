import React from 'react';
import { Link } from 'react-router-dom';
import styles from '../styles/auth.module.css';

export default function Signup() {
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Signup form submitted');
  };

  return (
    <div className={styles.authContainer}>
      <form className={styles.authForm} onSubmit={handleSubmit}>
        <h1 className={styles.authTitle}>Create an account</h1>
        <p className={styles.authSubtitle}>Enter your details to get started</p>

        <input
          type="text"
          className={styles.authInput}
          placeholder="Full name"
          required
        />
        <input
          type="email"
          className={styles.authInput}
          placeholder="Email address"
          required
        />
        <input
          type="password"
          className={styles.authInput}
          placeholder="Password"
          required
        />
        <input
          type="password"
          className={styles.authInput}
          placeholder="Confirm password"
          required
        />

        <button type="submit" className={styles.authButton}>Sign up</button>

        <div className={styles.authDivider}>
          <div className={styles.authDividerLine}></div>
          <span className={styles.authDividerText}>or</span>
          <div className={styles.authDividerLine}></div>
        </div>

        <div className={styles.authSocial}>
          <button type="button" className={styles.authSocialButton}>
            <span className="material-symbols-outlined">G</span>
          </button>
          <button type="button" className={styles.authSocialButton}>
            <span className="material-symbols-outlined">facebook</span>
          </button>
          <button type="button" className={styles.authSocialButton}>
            <span className="material-symbols-outlined">apple</span>
          </button>
        </div>

        <p className={styles.authSubtitle}>
          Already have an account? <Link to="/login" className={styles.authLink}>Sign in</Link>
        </p>
      </form>
    </div>
  );
}
