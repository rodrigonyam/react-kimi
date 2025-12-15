// pages/Contact.js
import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="contact-page">
      <div className="container">
        <h1>Contact Us</h1>
        <p className="contact-subtitle">
          Ready to start your fitness journey? Get in touch with us today!
        </p>

        <div className="contact-content">
          <div className="contact-info">
            <h2>Get In Touch</h2>
            
            <div className="info-item">
              <Phone size={24} />
              <div>
                <h4>Phone</h4>
                <p>(555) 123-4567</p>
              </div>
            </div>

            <div className="info-item">
              <Mail size={24} />
              <div>
                <h4>Email</h4>
                <p>info@fitlifegym.com</p>
              </div>
            </div>

            <div className="info-item">
              <MapPin size={24} />
              <div>
                <h4>Address</h4>
                <p>123 Fitness Street<br />Health City, HC 12345</p>
              </div>
            </div>

            <div className="info-item">
              <Clock size={24} />
              <div>
                <h4>Hours</h4>
                <p>Mon-Fri: 5:00 AM - 11:00 PM<br />
                   Sat-Sun: 6:00 AM - 10:00 PM</p>
              </div>
            </div>
          </div>

          <div className="contact-form">
            <h2>Send us a Message</h2>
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
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;