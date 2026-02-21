import React, { useState } from 'react';
import styles from './Page.module.css';

const ALL_SPECIALITIES = [
  { icon: '❤️', title: 'Cardiac Sciences', desc: 'Advanced heart care including bypass surgery, angioplasty, valve replacement, and heart failure management by top cardiologists.', dept: 'Surgery' },
  { icon: '🧠', title: 'Neuro Sciences', desc: 'Comprehensive brain and spine care — stroke management, epilepsy, neurosurgery, and spine disorders.', dept: 'Surgery' },
  { icon: '🦴', title: 'Orthopaedics', desc: 'Joint replacement, arthroscopy, sports medicine, spine surgery, and trauma care with robotic assistance.', dept: 'Surgery' },
  { icon: '🎗️', title: 'Oncology', desc: 'Complete cancer care — medical oncology, surgical oncology, radiation therapy, and immunotherapy.', dept: 'Medical' },
  { icon: '🫁', title: 'Pulmonology', desc: 'Lung diseases, asthma, COPD, sleep apnea, and respiratory critical care managed by expert pulmonologists.', dept: 'Medical' },
  { icon: '🍼', title: 'Mother & Child', desc: 'Obstetrics, gynecology, neonatology, and paediatrics under one roof for complete mother and child care.', dept: 'Medical' },
  { icon: '🔬', title: 'Gastroenterology', desc: 'Digestive disorders, liver disease, endoscopy, colonoscopy, and advanced GI surgery.', dept: 'Medical' },
  { icon: '💉', title: 'Transplant Centre', desc: 'Kidney, liver, heart, and bone marrow transplant by internationally trained transplant surgeons.', dept: 'Surgery' },
  { icon: '👁️', title: 'Ophthalmology', desc: 'Cataract, glaucoma, retinal disorders, LASIK, and corneal transplant with precision technology.', dept: 'Medical' },
  { icon: '🦷', title: 'Dental & Maxillofacial', desc: 'Advanced dental implants, jaw surgery, orthodontics, and oral cancer treatment.', dept: 'Medical' },
  { icon: '🩺', title: 'General Medicine', desc: 'Diagnosis and treatment of complex systemic diseases, diabetes, hypertension, and infectious diseases.', dept: 'Medical' },
  { icon: '🧬', title: 'Nephrology & Urology', desc: 'Kidney disease management, dialysis, kidney stones, prostate disorders, and urological cancers.', dept: 'Surgery' },
];

const FILTERS = ['All', 'Medical', 'Surgery'];

function Specialities() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? ALL_SPECIALITIES : ALL_SPECIALITIES.filter(s => s.dept === active);

  return (
    <div>
      <div className={styles.pageBanner}>
        <div className={styles.bannerContent}>
          <div className={styles.bannerTag}>Our Expertise</div>
          <h1>Centers of Excellence</h1>
          <p>50+ specialities. 200+ experts. One destination for all your healthcare needs.</p>
        </div>
      </div>

      <section className={styles.section}>
        {/* Filter Tabs */}
        <div className={styles.filterRow}>
          {FILTERS.map(f => (
            <button
              key={f}
              className={`${styles.filterBtn} ${active === f ? styles.filterActive : ''}`}
              onClick={() => setActive(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className={styles.cardGrid4}>
          {filtered.map(s => (
            <div key={s.title} className={styles.specCard}>
              <div className={styles.specIcon}>{s.icon}</div>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
              <button className={styles.learnBtn}>Book Appointment →</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Specialities;
