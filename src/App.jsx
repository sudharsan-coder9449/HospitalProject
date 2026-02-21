import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import EmergencyStrip from './components/EmergencyStrip';
import Footer from './components/Footer';

import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import Specialities from './pages/Specialities';
import DoctorsPage from './pages/DoctorsPage';
import Patients from './pages/Patients';
import HealthPlans from './pages/HealthPlans';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <EmergencyStrip />
      <Navbar />
      <Routes>
        <Route path="/"             element={<Home />} />
        <Route path="/about"        element={<AboutUs />} />
        <Route path="/specialities" element={<Specialities />} />
        <Route path="/doctors"      element={<DoctorsPage />} />
        <Route path="/patients"     element={<Patients />} />
        <Route path="/health-plans" element={<HealthPlans />} />
        <Route path="/contact"      element={<Contact />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
