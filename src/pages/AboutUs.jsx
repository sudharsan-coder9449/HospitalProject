import React from 'react';
import styles from './Page.module.css';

function AboutUs() {
  return (
    <div>
      {/* HERO BANNER */}
      <div className={styles.pageBanner}>
        <div className={styles.bannerContent}>
          <div className={styles.bannerTag}>Who We Are</div>
          <h1>About MediCare Hospital</h1>
          <p>25 years of compassionate care, clinical excellence, and medical innovation.</p>
        </div>
      </div>

      {/* MISSION */}
      <section className={styles.section}>
        <div className={styles.twoCol}>
          <div className={styles.textBlock}>
            <div className={styles.tag}>Our Mission</div>
            <h2>Healing with Heart & Science</h2>
            <p>Founded in 1999, MediCare Hospital has grown into one of Tamil Nadu's most trusted multi-specialty hospitals. We combine world-class medical expertise with genuine compassion to deliver healthcare that transforms lives.</p>
            <p style={{marginTop: '16px'}}>Our team of 200+ specialists, supported by cutting-edge technology and NABH accreditation, ensures every patient receives the highest standard of care — from first consultation to full recovery.</p>
          </div>
          <div className={styles.statsGrid}>
            {[
              { num: '25+', label: 'Years of Excellence' },
              { num: '5L+', label: 'Patients Treated' },
              { num: '200+', label: 'Expert Doctors' },
              { num: '50+', label: 'Specialities' },
            ].map(s => (
              <div key={s.label} className={styles.statBox}>
                <div className={styles.statNum}>{s.num}</div>
                <div className={styles.statLabel}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section className={styles.sectionGray}>
        <div className={styles.sectionHeader}>
          <div className={styles.tag}>Leadership</div>
          <h2>Our Management Team</h2>
        </div>
        <div className={styles.cardGrid3}>
          {[
            { emoji: '👨‍⚕️', name: 'Dr. Senthil Kumar', role: 'Chairman & Managing Director', desc: 'Pioneer in cardiac surgery with 30+ years of experience.' },
            { emoji: '👩‍⚕️', name: 'Dr. Lakshmi Priya', role: 'Medical Director', desc: 'Renowned neurologist, driving clinical excellence across departments.' },
            { emoji: '👨‍💼', name: 'Mr. Aravind Rajan', role: 'CEO & Administrator', desc: 'Healthcare management expert with vision for patient-centric care.' },
          ].map(p => (
            <div key={p.name} className={styles.personCard}>
              <div className={styles.personAvatar}>{p.emoji}</div>
              <h4>{p.name}</h4>
              <div className={styles.personRole}>{p.role}</div>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* AWARDS */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <div className={styles.tag}>Recognition</div>
          <h2>Awards & Accreditations</h2>
        </div>
        <div className={styles.awardGrid}>
          {[
            { icon: '🏆', title: 'NABH Accredited', year: '2008 – Present' },
            { icon: '🥇', title: 'Best Hospital – Tamil Nadu', year: '2022' },
            { icon: '🎗️', title: 'Excellence in Oncology Care', year: '2021' },
            { icon: '❤️', title: 'Top Cardiac Centre – South India', year: '2023' },
          ].map(a => (
            <div key={a.title} className={styles.awardCard}>
              <div className={styles.awardIcon}>{a.icon}</div>
              <h4>{a.title}</h4>
              <p>{a.year}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default AboutUs;
