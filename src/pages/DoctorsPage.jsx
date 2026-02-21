import React, { useState } from 'react';
import styles from './Page.module.css';

const DOCTORS = [
  { emoji: '👨‍⚕️', name: 'Dr. Rajiv Sharma',    specialty: 'Cardiology',        exp: '22 Yrs', qual: 'MD, DM (Cardiology)', stars: 5, dept: 'Cardiology' },
  { emoji: '👩‍⚕️', name: 'Dr. Priya Venkat',     specialty: 'Neurology',         exp: '18 Yrs', qual: 'MBBS, MD, DM (Neuro)', stars: 5, dept: 'Neurology' },
  { emoji: '👨‍⚕️', name: 'Dr. Arun Krishnan',   specialty: 'Oncology',          exp: '15 Yrs', qual: 'MS, MCh (Surgical Onco)', stars: 4, dept: 'Oncology' },
  { emoji: '👩‍⚕️', name: 'Dr. Meera Iyer',       specialty: 'Gynaecology',       exp: '20 Yrs', qual: 'MBBS, MS (OBG)', stars: 5, dept: 'Gynaecology' },
  { emoji: '👨‍⚕️', name: 'Dr. Suresh Pandian',  specialty: 'Orthopaedics',      exp: '17 Yrs', qual: 'MS (Ortho), Fellowship (UK)', stars: 5, dept: 'Orthopaedics' },
  { emoji: '👩‍⚕️', name: 'Dr. Kavitha Rajan',   specialty: 'Paediatrics',       exp: '14 Yrs', qual: 'MBBS, MD (Paeds)', stars: 5, dept: 'Paediatrics' },
  { emoji: '👨‍⚕️', name: 'Dr. Bala Murugan',    specialty: 'Gastroenterology',  exp: '19 Yrs', qual: 'MD, DM (Gastro)', stars: 4, dept: 'Gastroenterology' },
  { emoji: '👩‍⚕️', name: 'Dr. Nithya Selvan',   specialty: 'Nephrology',        exp: '12 Yrs', qual: 'MD, DM (Nephro)', stars: 5, dept: 'Nephrology' },
];

const DEPTS = ['All', 'Cardiology', 'Neurology', 'Oncology', 'Gynaecology', 'Orthopaedics', 'Paediatrics', 'Gastroenterology', 'Nephrology'];

function DoctorsPage() {
  const [active, setActive] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = DOCTORS
    .filter(d => active === 'All' || d.dept === active)
    .filter(d => d.name.toLowerCase().includes(search.toLowerCase()) || d.specialty.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <div className={styles.pageBanner}>
        <div className={styles.bannerContent}>
          <div className={styles.bannerTag}>Our Specialists</div>
          <h1>Meet Our Expert Doctors</h1>
          <p>Board-certified specialists with decades of experience and compassionate care.</p>
        </div>
      </div>

      <section className={styles.section}>
        {/* Search */}
        <div className={styles.searchBar}>
          <input
            type="text"
            placeholder="🔍  Search by doctor name or speciality..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className={styles.searchInput}
          />
        </div>

        {/* Filter */}
        <div className={styles.filterRow} style={{ flexWrap: 'wrap' }}>
          {DEPTS.map(d => (
            <button
              key={d}
              className={`${styles.filterBtn} ${active === d ? styles.filterActive : ''}`}
              onClick={() => setActive(d)}
            >
              {d}
            </button>
          ))}
        </div>

        {/* Doctors Grid */}
        <div className={styles.doctorGrid}>
          {filtered.map(doc => (
            <div key={doc.name} className={styles.doctorCard}>
              <div className={styles.doctorAvatar}>{doc.emoji}</div>
              <div className={styles.docStars}>{'★'.repeat(doc.stars)}{'☆'.repeat(5 - doc.stars)}</div>
              <h4>{doc.name}</h4>
              <div className={styles.docSpecialty}>{doc.specialty}</div>
              <div className={styles.docQual}>{doc.qual}</div>
              <div className={styles.docExp}>🕐 {doc.exp} Experience</div>
              <button className={styles.bookDocBtn}>📅 Book Appointment</button>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className={styles.noResult}>😔 No doctors found. Try a different search.</div>
        )}
      </section>
    </div>
  );
}

export default DoctorsPage;
