import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate submission
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="container contact-page fade-in">
      <section className="contact-hero">
        <h1>Contact Us</h1>
        <p className="subtitle">Have any questions, concerns, or feedback? Get in touch with our team.</p>
      </section>

      <div className="contact-grid">
        {/* Contact Info Sidebar */}
        <div className="contact-info-section">
          <h2>Get In Touch</h2>
          <p className="contact-desc">
            We are always here to help. Reach out through any of these channels or fill out the form, and we'll get back to you within 24 hours.
          </p>

          <div className="info-cards">
            <div className="info-card">
              <div className="icon-container"><MapPin size={20} /></div>
              <div>
                <h3>Office Address</h3>
                <p>123 Commerce Way, Tech City, USA</p>
              </div>
            </div>

            <div className="info-card">
              <div className="icon-container"><Phone size={20} /></div>
              <div>
                <h3>Call Support</h3>
                <p>+1 (555) 019-2834</p>
                <span>Mon - Fri, 9am - 6pm EST</span>
              </div>
            </div>

            <div className="info-card">
              <div className="icon-container"><Mail size={20} /></div>
              <div>
                <h3>Email Support</h3>
                <p>support@nexshop.com</p>
                <span>Replies within 24 hours</span>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form Section */}
        <div className="contact-form-section">
          {submitted ? (
            <div className="contact-success-box">
              <CheckCircle2 size={48} className="success-icon" />
              <h3>Message Sent!</h3>
              <p>Thank you for reaching out to NexShop. Our support team will review your message and respond shortly.</p>
              <button onClick={() => setSubmitted(false)} className="btn-secondary">
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <h2>Send Us a Message</h2>
              
              <div className="form-row-two">
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  placeholder="How can we help you?"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  rows="5"
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn-contact-submit">
                <Send size={18} /> Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;
