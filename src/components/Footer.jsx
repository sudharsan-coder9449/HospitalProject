import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        <div className={styles.brand}>
          <h3>🏥 MediCare Hospital</h3>
          <p>Providing world-class healthcare with compassion and advanced technology since 1999. Your health, our mission.</p>
        </div>
        <div className={styles.col}>
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/doctors">Doctors</Link>
          <Link to="/specialities">Departments</Link>
          <Link to="/patients">Patients</Link>
        </div>
        <div className={styles.col}>
          <h4>Specialities</h4>
          <Link to="/specialities">Cardiology</Link>
          <Link to="/specialities">Neurology</Link>
          <Link to="/specialities">Oncology</Link>
          <Link to="/specialities">Orthopaedics</Link>
          <Link to="/specialities">Paediatrics</Link>
        </div>
        <div className={styles.col}>
          <h4>Contact</h4>
          <Link to="/contact">📍 Chennai, Tamil Nadu</Link>
          <Link to="/contact">📞 1800-123-4567</Link>
          <Link to="/contact">✉️ info@medicare.com</Link>
          <a href="#">🕐 24/7 Emergency</a>
        </div>
      </div>
      <div className={styles.bottom}>
        © 2025 MediCare Hospital. All rights reserved. | Privacy Policy | Terms of Use
      </div>
    </footer>
  );
}

export default Footer;
