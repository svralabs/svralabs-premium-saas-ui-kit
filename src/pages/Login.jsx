import React from 'react';
import { Link } from 'react-router-dom';
import styles from '../styles/auth.module.css';

export default function Login() {
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login form submitted');
  };

  return (
    <div className={styles.authContainer}>
      <form className={styles.authForm} onSubmit={handleSubmit}>
        <h1 className={styles.authTitle}>Welcome back</h1>
        <p className={styles.authSubtitle}>Enter your credentials to access your account</p>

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

        <button type="submit" className={styles.authButton}>Sign in</button>

        <Link to="/forgot-password" className={styles.authLink}>Forgot password?</Link>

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
          Don't have an account? <Link to="/signup" className={styles.authLink}>Sign up</Link>
        </p>
      </form>
    </div>
  );
}
