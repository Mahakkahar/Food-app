import React, { useState } from 'react';
import "../styles/ContactUs.css";
import Header from '../components/Layouts/Header';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState('');
  const [showPopup, setShowPopup] = useState(false); // ✅ Popup state

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("Sending message...");

    setTimeout(() => {
      setStatus("✅ Message Sent Successfully!");
      setFormData({ name: '', email: '', message: '' });
      setShowPopup(true); // ✅ Show popup
    }, 2000);
  };

  const closePopup = () => {
    setShowPopup(false); // ✅ Close popup
  };

  return (
    <div>
      <Header />
      <div className="contact-container">
        <header className="contact-header">
          <h1>📩 Contact Sweet Shop</h1>
          <p>We'd love to hear from you! Please fill in the form below.</p>
        </header>

        <section className="contact-form">
          <h2>Send us a message</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter your full name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Enter your email address"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Your Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Write your message here..."
              />
            </div>

            <button type="submit" className="submit-btn">Send Message</button>
          </form>
        </section>

        <footer className="contact-footer">
          <p>&copy; 2024 Sweet Shop. All Rights Reserved.</p>
        </footer>
      </div>

      {/* ✅ Popup Modal */}
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-box">
            <h3>🎉 Success!</h3>
            <p>{status}</p>
            <button className="close-btn" onClick={closePopup}>OK</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactUs;
