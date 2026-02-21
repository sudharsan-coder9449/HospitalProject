import React, { useState } from 'react';
import styles from './AppointmentForm.module.css';

const TABS = ['New Patient', 'Existing Patient', 'Video Consult'];

const DEPARTMENTS = [
  'Cardiology', 'Neurology', 'Oncology', 'Orthopaedics',
  'Gynaecology & Obstetrics', 'Paediatrics', 'Gastroenterology',
  'Nephrology', 'Pulmonology', 'Dermatology', 'ENT', 'General Medicine',
];

function AppointmentForm() {
  const [activeTab, setActiveTab] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [refNumber, setRefNumber] = useState('');

  const [form, setForm] = useState({
    firstName: '', lastName: '', phone: '', email: '',
    dob: '', gender: '', department: '', date: '', time: '', symptoms: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const ref = 'MH-' + Date.now().toString().slice(-6);
    setRefNumber(ref);
    setShowModal(true);
    setForm({
      firstName: '', lastName: '', phone: '', email: '',
      dob: '', gender: '', department: '', date: '', time: '', symptoms: '',
    });
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <>
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <div className={styles.cardIcon}>📋</div>
          <div>
            <h3>Book an Appointment</h3>
            <p>Fill in your details — we'll confirm within 2 hours</p>
          </div>
        </div>

        <div className={styles.tabs}>
          {TABS.map((tab, i) => (
            <button
              key={tab}
              className={`${styles.tab} ${activeTab === i ? styles.activeTab : ''}`}
              onClick={() => setActiveTab(i)}
            >
              {tab}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          <div className={styles.grid}>
            <div className={styles.formGroup}>
              <label>First Name *</label>
              <input name="firstName" value={form.firstName} onChange={handleChange} placeholder="Arjun" required />
            </div>
            <div className={styles.formGroup}>
              <label>Last Name *</label>
              <input name="lastName" value={form.lastName} onChange={handleChange} placeholder="Kumar" required />
            </div>
            <div className={styles.formGroup}>
              <label>Phone Number *</label>
              <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" required />
            </div>
            <div className={styles.formGroup}>
              <label>Email Address</label>
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="arjun@email.com" />
            </div>
            <div className={styles.formGroup}>
              <label>Date of Birth</label>
              <input name="dob" type="date" value={form.dob} onChange={handleChange} />
            </div>
            <div className={styles.formGroup}>
              <label>Gender</label>
              <select name="gender" value={form.gender} onChange={handleChange}>
                <option value="">Select Gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
            <div className={`${styles.formGroup} ${styles.full}`}>
              <label>Speciality / Department *</label>
              <select name="department" value={form.department} onChange={handleChange} required>
                <option value="">Choose Department</option>
                {DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div className={styles.formGroup}>
              <label>Preferred Date *</label>
              <input name="date" type="date" min={today} value={form.date} onChange={handleChange} required />
            </div>
            <div className={styles.formGroup}>
              <label>Preferred Time</label>
              <select name="time" value={form.time} onChange={handleChange}>
                <option>Morning (9 AM – 12 PM)</option>
                <option>Afternoon (12 PM – 4 PM)</option>
                <option>Evening (4 PM – 7 PM)</option>
              </select>
            </div>
            <div className={`${styles.formGroup} ${styles.full}`}>
              <label>Brief Symptoms / Reason</label>
              <textarea name="symptoms" value={form.symptoms} onChange={handleChange} placeholder="Describe your symptoms briefly..." />
            </div>
          </div>
          <button type="submit" className={styles.submitBtn}>
            ✅ Confirm Appointment →
          </button>
        </form>
      </div>

      {showModal && (
        <div className={styles.overlay}>
          <div className={styles.modal}>
            <div className={styles.modalIcon}>✅</div>
            <h3>Appointment Booked!</h3>
            <p>Our team will call you within 2 hours to confirm your slot.</p>
            <div className={styles.ref}>📋 Reference: {refNumber}</div>
            <button className={styles.closeBtn} onClick={() => setShowModal(false)}>Done</button>
          </div>
        </div>
      )}
    </>
  );
}

export default AppointmentForm;
