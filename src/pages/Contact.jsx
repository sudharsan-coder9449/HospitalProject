import React, { useState } from 'react';
import styles from './Page.module.css';

function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', phone: '', email: '', subject: '', message: '' });
  };

  return (
    <div>
      <div className={styles.pageBanner}>
        <div className={styles.bannerContent}>
          <div className={styles.bannerTag}>Get In Touch</div>
          <h1>Contact Us</h1>
          <p>We're always here to help. Reach out to us anytime.</p>
        </div>
      </div>

      <section className={styles.section}>
        <div className={styles.contactGrid}>

          {/* Info */}
          <div className={styles.contactInfo}>
            <h3>Reach Us</h3>
            <div className={styles.contactItem}>
              <div className={styles.contactIcon}>📍</div>
              <div>
                <h5>Address</h5>
                <p>No. 45, Anna Salai, Teynampet,<br />Chennai – 600 018, Tamil Nadu</p>
              </div>
            </div>
            <div className={styles.contactItem}>
              <div className={styles.contactIcon}>📞</div>
              <div>
                <h5>Phone</h5>
                <p>General: 044-2800-1234</p>
                <p>Emergency: 1800-123-4567 (Toll Free)</p>
                <p>Ambulance: 104</p>
              </div>
            </div>
            <div className={styles.contactItem}>
              <div className={styles.contactIcon}>✉️</div>
              <div>
                <h5>Email</h5>
                <p>info@medicare.com</p>
                <p>appointments@medicare.com</p>
              </div>
            </div>
            <div className={styles.contactItem}>
              <div className={styles.contactIcon}>🕐</div>
              <div>
                <h5>Hours</h5>
                <p>OPD: Mon – Sat, 8 AM – 8 PM</p>
                <p>Emergency: 24/7, 365 days</p>
              </div>
            </div>

            <div className={styles.mapBox}>
              🗺️ Chennai, Tamil Nadu
              <p>Anna Salai, Teynampet</p>
            </div>
          </div>

          {/* Form */}
          <div className={styles.contactFormBox}>
            <h3>Send Us a Message</h3>
            {sent ? (
              <div className={styles.contactSuccess}>
                ✅ Message sent! We'll get back to you within 24 hours.
                <br />
                <button className={styles.resetBtn} onClick={() => setSent(false)}>Send another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className={styles.contactForm}>
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label>Full Name *</label>
                    <input name="name" value={form.name} onChange={handleChange} placeholder="Arjun Kumar" required />
                  </div>
                  <div className={styles.formGroup}>
                    <label>Phone *</label>
                    <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" required />
                  </div>
                </div>
                <div className={styles.formGroup}>
                  <label>Email</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="arjun@email.com" />
                </div>
                <div className={styles.formGroup}>
                  <label>Subject *</label>
                  <select name="subject" value={form.subject} onChange={handleChange} required>
                    <option value="">Select a subject</option>
                    <option>Appointment Inquiry</option>
                    <option>Medical Query</option>
                    <option>Billing & Insurance</option>
                    <option>Feedback / Complaint</option>
                    <option>International Patient Services</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className={styles.formGroup}>
                  <label>Message *</label>
                  <textarea name="message" value={form.message} onChange={handleChange} placeholder="Write your message here..." rows={5} required />
                </div>
                <button type="submit" className={styles.contactSubmitBtn}>
                  📨 Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
