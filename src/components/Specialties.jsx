import React, { useEffect, useRef } from 'react';
import styles from './Specialties.module.css';

const SPECIALTIES = [
  { icon: '❤️', title: 'Cardiac Sciences', desc: 'Advanced heart care & surgery' },
  { icon: '🧠', title: 'Neuro Sciences', desc: 'Brain & spine treatments' },
  { icon: '🦴', title: 'Orthopaedics', desc: 'Joint replacement & sports' },
  { icon: '🎗️', title: 'Oncology', desc: 'Comprehensive cancer care' },
  { icon: '🫁', title: 'Pulmonology', desc: 'Lung & respiratory care' },
  { icon: '🍼', title: 'Mother & Child', desc: 'Maternity & paediatrics' },
  { icon: '🔬', title: 'Gastroenterology', desc: 'Digestive system disorders' },
  { icon: '💉', title: 'Transplant Centre', desc: 'Kidney, liver, heart transplant' },
];

function Specialties() {
  const cardsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }
        });
      },
      { threshold: 0.1 }
    );
    cardsRef.current.forEach((card) => card && observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <div className={styles.tag}>Our Expertise</div>
        <h2>Centers of Excellence</h2>
        <p>Advanced care across all major medical specialties with state-of-the-art technology.</p>
      </div>
      <div className={styles.grid}>
        {SPECIALTIES.map((s, i) => (
          <div
            key={s.title}
            className={styles.card}
            ref={(el) => (cardsRef.current[i] = el)}
            style={{ opacity: 0, transform: 'translateY(20px)', transition: `all 0.5s ease ${i * 0.07}s` }}
          >
            <div className={styles.icon}>{s.icon}</div>
            <h4>{s.title}</h4>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Specialties;
