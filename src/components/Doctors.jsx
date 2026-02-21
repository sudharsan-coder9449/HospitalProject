import React from 'react';
import styles from './Doctors.module.css';

const DOCTORS = [
  { emoji: '👨‍⚕️', name: 'Dr. Rajiv Sharma',  specialty: 'Cardiology',   exp: '22 Years Experience', stars: 5 },
  { emoji: '👩‍⚕️', name: 'Dr. Priya Venkat',   specialty: 'Neurology',    exp: '18 Years Experience', stars: 5 },
  { emoji: '👨‍⚕️', name: 'Dr. Arun Krishnan', specialty: 'Oncology',     exp: '15 Years Experience', stars: 4 },
  { emoji: '👩‍⚕️', name: 'Dr. Meera Iyer',     specialty: 'Gynaecology',  exp: '20 Years Experience', stars: 5 },
];

function Doctors({ onBookClick }) {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <div className={styles.tag}>Our Team</div>
        <h2>Meet Our Specialists</h2>
        <p>Experienced, board-certified doctors dedicated to your well-being.</p>
      </div>
      <div className={styles.grid}>
        {DOCTORS.map((doc) => (
          <div key={doc.name} className={styles.card}>
            <div className={styles.avatar}>{doc.emoji}</div>
            <div className={styles.stars}>
              {'★'.repeat(doc.stars)}{'☆'.repeat(5 - doc.stars)}
            </div>
            <h4>{doc.name}</h4>
            <div className={styles.specialty}>{doc.specialty}</div>
            <div className={styles.exp}>{doc.exp}</div>
            <button className={styles.bookBtn} onClick={onBookClick}>Book Now</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Doctors;
