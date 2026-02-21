import React from 'react';
import AppointmentForm from './AppointmentForm';
import styles from './Hero.module.css';

function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <div className={styles.badge}>✦ Trusted by 5 Lakh+ Patients</div>
        <h1>
          Your Health,<br />
          Our <span className={styles.highlight}>Priority</span>
        </h1>
        <p>
          World-class medical care with compassion. Book an appointment with our
          expert specialists and begin your journey to better health today.
        </p>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <div className={styles.statNum}>200+</div>
            <div className={styles.statLabel}>Specialists</div>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <div className={styles.statNum}>50+</div>
            <div className={styles.statLabel}>Departments</div>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <div className={styles.statNum}>25 Yrs</div>
            <div className={styles.statLabel}>Experience</div>
          </div>
        </div>
      </div>

      <div id="appointmentForm">
        <AppointmentForm />
      </div>
    </section>
  );
}

export default Hero;
