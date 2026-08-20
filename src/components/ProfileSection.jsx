import React from 'react';
import styles from '../styles/settings.module.css';

const ProfileSection = () => {
  const user = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    bio: 'Software engineer with a passion for creating beautiful and functional user interfaces.',
    location: 'San Francisco, CA',
    website: 'https://johndoe.com',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg'
  };

  return (
    <div className={styles.profileSection}>
      <div className={styles.profileImageContainer}>
        <img
          src={user.avatar}
          alt="Profile"
          className={styles.profileImage}
        />
        <span className={`material-symbols-outlined ${styles.editIcon}`}>
          edit
        </span>
      </div>
      <div className={styles.profileDetails}>
        <div className={styles.formGroup}>
          <label className={styles.label}>Full Name</label>
          <input
            type="text"
            className={styles.input}
            defaultValue={user.name}
          />
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label}>Email Address</label>
          <input
            type="email"
            className={styles.input}
            defaultValue={user.email}
          />
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label}>Bio</label>
          <textarea
            className={styles.textarea}
            defaultValue={user.bio}
          />
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label}>Location</label>
          <input
            type="text"
            className={styles.input}
            defaultValue={user.location}
          />
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label}>Website</label>
          <input
            type="url"
            className={styles.input}
            defaultValue={user.website}
          />
        </div>
        <button className={styles.button}>Save Changes</button>
      </div>
    </div>
  );
};

export default ProfileSection;
