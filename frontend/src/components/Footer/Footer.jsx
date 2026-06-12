import React from "react";
import "./Footer.css";

import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaBus
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">

        <div className="footer-top">

          {/* Brand */}
          <div className="footer-brand">

            <div className="footer-logo">
              <FaBus size={22} className="footer-logo-icon" />
              <span>BusBuddy</span>
            </div>

            <p className="footer-tagline">
              Your smart companion
              <br />
              for bus tracking.
            </p>

            <div className="footer-socials">

              <a href="#" className="social-icon">
                <FaFacebookF size={14} />
              </a>

              <a href="#" className="social-icon">
                <FaTwitter size={14} />
              </a>

              <a href="#" className="social-icon">
                <FaInstagram size={14} />
              </a>

              <a href="#" className="social-icon">
                <FaLinkedinIn size={14} />
              </a>

            </div>

          </div>

          {/* Quick Links */}
          <div className="footer-col">

            <h5 className="footer-col-title">
              Quick Links
            </h5>

            <ul className="footer-links">
              <li><a href="#">Home</a></li>
              <li><a href="#">Features</a></li>
              <li><a href="#">About</a></li>
              <li><a href="#">Contact</a></li>
            </ul>

          </div>

          {/* Important Links */}
          <div className="footer-col">

            <h5 className="footer-col-title">
              Important Links
            </h5>

            <ul className="footer-links">
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms & Conditions</a></li>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Support</a></li>
            </ul>

          </div>

          {/* Newsletter */}
          <div className="footer-col">

            <h5 className="footer-col-title">
              Newsletter
            </h5>

            <p className="footer-newsletter-text">
              Subscribe to get updates and latest news.
            </p>

            <div className="footer-newsletter">

              <input
                type="email"
                placeholder="Enter your email"
                className="newsletter-input"
              />

              <button className="newsletter-btn">
                <FaBus size={16} />
              </button>

            </div>

          </div>

        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <p>© 2026 BusBuddy. All rights reserved.</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;