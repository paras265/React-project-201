import React, { useEffect, useState } from "react";
import './footerfile.css';

const FooterFile = () => {
  const [showScrollBtn, setShowScrollBtn] = useState(false);

  // Show scroll-to-top button after 300px scroll
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollBtn(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    document.documentElement.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Column 1: Logo and Contact Info */}
        <div className="footer-col contact-col">
          <h2 className="logo">LUMEI.</h2>
          <p>Email: lumei@gmail.com</p>
          <p>Hours: Mon – Fri // 7am – 4pm (UTC-7)</p>
          <p>
            Address: 1200 Getty Center Drive, Los Angeles, <br />
            CA 90049, USA
          </p>
        </div>

        {/* Column 2: Information */}
        <div className="footer-col">
          <h4>Information</h4>
          <ul>
            <li>My Account</li>
            <li>Login</li>
            <li>My Cart</li>
            <li>Wishlist</li>
            <li>Checkout</li>
          </ul>
        </div>

        {/* Column 3: Services */}
        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            <li>About Us</li>
            <li>Careers</li>
            <li>Delivery Information</li>
            <li>Privacy Policy</li>
            <li>Terms & Condition</li>
          </ul>
        </div>

        {/* Column 4: Subscribe */}
        <div className="footer-col">
          <h4>Subscribe</h4>
          <p>
            Claim your exclusive discount code when you subscribe to our emails...
          </p>
          <input type="email" placeholder="Enter your email…" />
          <button className="subscribe-btn">SUBSCRIBE</button>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2024 – lumei. All Rights Reserved.</p>
      </div>

      {/* Scroll to Top Button */}
      {showScrollBtn && (
        <button
          className="scroll-top-btn"
          onClick={scrollToTop}
          aria-label="Scroll to top"
        >
          ↑
        </button>
      )}
    </footer>
  );
};

export default FooterFile;
