import React, { useState } from "react";
import "./Contact.css";
import { FiSend } from "react-icons/fi";


const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", form);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">

        {/* Header */}
        <div className="text-center contact-header">
          <span className="contact-badge">CONTACT US</span>
          <h2 className="contact-title">Get in Touch</h2>
        </div>

        <div className="contact-wrapper">

          {/* Left — Illustration */}
          <div className="contact-illustration">
            <div className="contact-envelope">
              <div className="envelope-body">
                <div className="envelope-flap"></div>
                <FiSend size={48} className="envelope-icon" />
              </div>
            </div>
            {/* Decorative dots */}
            <div className="contact-dot dot-1"></div>
            <div className="contact-dot dot-2"></div>
            <div className="contact-dot dot-3"></div>
          </div>

          {/* Right — Form */}
          <div className="contact-form-col">
            <form onSubmit={handleSubmit}>
              <div className="contact-row">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  className="contact-input"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  className="contact-input"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <textarea
                name="message"
                placeholder="Your Message"
                className="contact-input contact-textarea"
                rows={5}
                value={form.message}
                onChange={handleChange}
                required
              />
              <button type="submit" className="btn contact-btn">
                Send Message <FiSend size={15} style={{ marginLeft: 8 }} />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
