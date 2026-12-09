import React from 'react';
import styles from './LoadingModal.module.css';

const Loader = () => (
  <div className={styles.modal_screen} role="status" aria-live="polite" aria-label="Loading">
    <div className={styles.modal_center}>
      <div className={styles.loader} aria-hidden="true" />
      <span className={styles.loadingText}>Please wait</span>
    </div>
  </div>
);

export default Loader;
