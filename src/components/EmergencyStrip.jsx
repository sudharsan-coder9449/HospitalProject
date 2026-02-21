import React from 'react';
import styles from './EmergencyStrip.module.css';

function EmergencyStrip() {
  return (
    <div className={styles.strip}>
      <span>🚨</span>
      <strong>24/7 Emergency:</strong> Call <strong>1800-123-4567</strong>
      &nbsp;|&nbsp; Ambulance: <strong>104</strong>
      <span>🚑</span>
    </div>
  );
}

export default EmergencyStrip;
