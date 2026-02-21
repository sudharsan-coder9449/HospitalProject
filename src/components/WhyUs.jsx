import React from 'react';
import styles from './WhyUs.module.css';

const REASONS = [
  { icon: '🏆', title: 'NABH Accredited',     desc: 'Nationally accredited for quality and patient safety standards. Your well-being is backed by rigorous certification.' },
  { icon: '⚡', title: '24/7 Emergency Care', desc: 'Our emergency team is available round the clock, 365 days a year, ready to handle any medical crisis.' },
  { icon: '🔬', title: 'Advanced Technology', desc: 'Equipped with the latest diagnostic and surgical technology including robotic surgery and precision medicine.' },
  { icon: '💊', title: 'Integrated Pharmacy', desc: 'On-site pharmacy with all medications available. Discharge prescriptions filled immediately for your convenience.' },
  { icon: '🌐', title: 'Telemedicine',         desc: 'Consult with our specialists from the comfort of your home via secure video consultations.' },
  { icon: '🛡️', title: 'Insurance Accepted',  desc: 'We work with all major insurance providers and offer transparent pricing with no hidden charges.' },
];

function WhyUs() {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <div className={styles.tag}>Why Choose Us</div>
        <h2>Healthcare You Can Trust</h2>
        <p>From diagnosis to recovery, we're with you every step of the way.</p>
      </div>
      <div className={styles.grid}>
        {REASONS.map((r) => (
          <div key={r.title} className={styles.card}>
            <span className={styles.icon}>{r.icon}</span>
            <h4>{r.title}</h4>
            <p>{r.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyUs;
