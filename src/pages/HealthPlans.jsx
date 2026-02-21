import React, { useState } from 'react';
import styles from './Page.module.css';

const PLANS = [
  {
    name: 'Silver Care',
    price: '₹2,999',
    period: '/year',
    color: '#5a7a9a',
    features: [
      '2 General Consultations',
      'Annual Health Checkup',
      'Blood Tests (Basic)',
      '10% Discount on Pharmacy',
      'Emergency Helpline Access',
    ],
    notIncluded: ['Specialist Consultations', 'Dental & Eye Care', 'Surgery Coverage'],
  },
  {
    name: 'Gold Care',
    price: '₹6,999',
    period: '/year',
    color: '#e8a020',
    featured: true,
    features: [
      '5 Specialist Consultations',
      'Comprehensive Health Checkup',
      'Blood Tests + Imaging (Basic)',
      '20% Discount on Pharmacy',
      '1 Free Dental Consultation',
      'Priority Appointment Booking',
    ],
    notIncluded: ['Surgery Coverage', 'Hospitalization Cover'],
  },
  {
    name: 'Platinum Care',
    price: '₹14,999',
    period: '/year',
    color: '#0a3d62',
    features: [
      'Unlimited Consultations',
      'Executive Health Checkup',
      'Full Diagnostics Coverage',
      '30% Discount on Pharmacy',
      'Dental + Eye Care',
      'Surgery Coverage (up to ₹1L)',
      'Dedicated Care Coordinator',
      'Free Ambulance Service',
    ],
    notIncluded: [],
  },
];

const INSURANCES = [
  'Star Health Insurance', 'HDFC ERGO', 'Bajaj Allianz', 'New India Assurance',
  'United India', 'Oriental Insurance', 'ICICI Lombard', 'SBI Health Insurance',
];

function HealthPlans() {
  const [selectedPlan, setSelectedPlan] = useState(null);

  return (
    <div>
      <div className={styles.pageBanner}>
        <div className={styles.bannerContent}>
          <div className={styles.bannerTag}>Affordable Care</div>
          <h1>Health Plans & Insurance</h1>
          <p>Choose the right plan for you and your family. Quality healthcare at transparent prices.</p>
        </div>
      </div>

      {/* Plans */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <div className={styles.tag}>Our Plans</div>
          <h2>Pick Your Health Plan</h2>
        </div>

        <div className={styles.plansGrid}>
          {PLANS.map(plan => (
            <div
              key={plan.name}
              className={`${styles.planCard} ${plan.featured ? styles.planFeatured : ''}`}
              style={{ borderColor: plan.featured ? plan.color : '#d0e4f4' }}
            >
              {plan.featured && <div className={styles.planBadge}>⭐ Most Popular</div>}
              <div className={styles.planName} style={{ color: plan.color }}>{plan.name}</div>
              <div className={styles.planPrice}>{plan.price}<span>{plan.period}</span></div>
              <ul className={styles.planFeatures}>
                {plan.features.map(f => <li key={f}><span className={styles.check}>✅</span> {f}</li>)}
                {plan.notIncluded.map(f => <li key={f} className={styles.notIncluded}><span>❌</span> {f}</li>)}
              </ul>
              <button
                className={styles.planBtn}
                style={{ background: plan.color }}
                onClick={() => setSelectedPlan(plan.name)}
              >
                Get {plan.name}
              </button>
            </div>
          ))}
        </div>

        {selectedPlan && (
          <div className={styles.planSuccess}>
            ✅ You selected <strong>{selectedPlan}</strong>! Our team will contact you within 24 hours.
            <button onClick={() => setSelectedPlan(null)} className={styles.planSuccessClose}>✕</button>
          </div>
        )}
      </section>

      {/* Insurance */}
      <section className={styles.sectionGray}>
        <div className={styles.sectionHeader}>
          <div className={styles.tag}>Insurance</div>
          <h2>Accepted Insurance Partners</h2>
          <p style={{ color: '#5a7a9a', marginTop: '8px' }}>We are empanelled with all major insurance providers for cashless treatment.</p>
        </div>
        <div className={styles.insuranceGrid}>
          {INSURANCES.map(ins => (
            <div key={ins} className={styles.insuranceCard}>
              🛡️ {ins}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default HealthPlans;
