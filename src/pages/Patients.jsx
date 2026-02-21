import React from 'react';
import styles from './Page.module.css';

const SERVICES = [
  { icon: '📋', title: 'OPD Registration', desc: 'Easy walk-in or online registration for outpatient consultations with minimal waiting time.' },
  { icon: '🛏️', title: 'Inpatient Admission', desc: 'Smooth admission process with dedicated patient coordinators to guide you through every step.' },
  { icon: '🚑', title: 'Emergency Services', desc: '24/7 emergency care with rapid response team, trauma unit, and critical care specialists.' },
  { icon: '💊', title: 'Pharmacy', desc: 'In-house pharmacy stocked with all medications. Open 24 hours for emergency requirements.' },
  { icon: '🧪', title: 'Diagnostics & Lab', desc: 'State-of-the-art diagnostic center with advanced imaging — MRI, CT Scan, PET Scan, X-Ray, and more.' },
  { icon: '🌐', title: 'International Patients', desc: 'Dedicated team for international patients with visa assistance, translation, and travel support.' },
];

const TESTIMONIALS = [
  { name: 'Ramesh K.', city: 'Chennai', text: 'The doctors and nurses were absolutely wonderful. My bypass surgery was successful and the recovery support was top class.', stars: 5 },
  { name: 'Fatima A.', city: 'Dubai (International)', text: 'Came from Dubai for knee replacement. MediCare arranged everything — airport pickup, visa letter, hotel. Outstanding care!', stars: 5 },
  { name: 'Preethi S.', city: 'Coimbatore', text: 'Delivered my baby here. The maternity ward was so clean and the staff so caring. Best experience of my life!', stars: 5 },
];

function Patients() {
  return (
    <div>
      <div className={styles.pageBanner}>
        <div className={styles.bannerContent}>
          <div className={styles.bannerTag}>Patient Care</div>
          <h1>We're Here for You</h1>
          <p>From admission to recovery, every step is designed around your comfort and care.</p>
        </div>
      </div>

      {/* Services */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <div className={styles.tag}>Our Services</div>
          <h2>Patient Services</h2>
        </div>
        <div className={styles.cardGrid3}>
          {SERVICES.map(s => (
            <div key={s.title} className={styles.serviceCard}>
              <div className={styles.serviceIcon}>{s.icon}</div>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Visitor Info */}
      <section className={styles.sectionBlue}>
        <div className={styles.sectionHeader}>
          <div className={styles.tag}>Visitor Info</div>
          <h2 style={{ color: 'white' }}>Visiting Hours & Guidelines</h2>
        </div>
        <div className={styles.infoGrid}>
          <div className={styles.infoCard}>
            <h4>🕐 General Wards</h4>
            <p>Morning: 8:00 AM – 10:00 AM</p>
            <p>Evening: 5:00 PM – 7:00 PM</p>
          </div>
          <div className={styles.infoCard}>
            <h4>🏥 ICU / NICU</h4>
            <p>Morning: 9:00 AM – 9:30 AM</p>
            <p>Evening: 6:00 PM – 6:30 PM</p>
            <p style={{ fontSize: '12px', opacity: 0.7, marginTop: '6px' }}>1 visitor at a time only</p>
          </div>
          <div className={styles.infoCard}>
            <h4>📋 Important Rules</h4>
            <p>• Valid ID required at entry</p>
            <p>• No food from outside</p>
            <p>• Maintain silence in wards</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <div className={styles.tag}>Patient Stories</div>
          <h2>What Our Patients Say</h2>
        </div>
        <div className={styles.cardGrid3}>
          {TESTIMONIALS.map(t => (
            <div key={t.name} className={styles.testimonialCard}>
              <div className={styles.testimonialStars}>{'★'.repeat(t.stars)}</div>
              <p className={styles.testimonialText}>"{t.text}"</p>
              <div className={styles.testimonialName}>{t.name}</div>
              <div className={styles.testimonialCity}>{t.city}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Patients;
