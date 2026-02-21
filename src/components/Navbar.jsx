import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './Navbar.module.css';

function Navbar() {
  const navigate = useNavigate();

  const handleBook = () => {
    navigate('/');
    setTimeout(() => {
      document.getElementById('appointmentForm')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <nav className={styles.nav}>
      <Link to="/" className={styles.logo}>
        <div className={styles.logoIcon}>🏥</div>
        <div>
          <div className={styles.logoText}>MediCare</div>
          <div className={styles.logoSub}>Multi-Specialty Hospital</div>
        </div>
      </Link>

      <div className={styles.navLinks}>
        <Link to="/about">About Us</Link>
        <Link to="/specialities">Specialities</Link>
        <Link to="/doctors">Doctors</Link>
        <Link to="/patients">Patients</Link>
        <Link to="/health-plans">Health Plans</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <button className={styles.navBtn} onClick={handleBook}>
        📅 Book Appointment
      </button>
    </nav>
  );
}

export default Navbar;
