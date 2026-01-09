import React from "react";
import styles from "./Footer.module.css";
import Logo from "../../assets/Logos/Logo.png"

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Logo and Description Section */}
        <div className={styles.brandSection}>
          <div className={styles.logo}>
            <img className={styles.LogoImg} src={Logo} alt="" />
          </div>
          <p className={styles.description}>
            We're always in search for talented and motivated people. Don't be
            shy introduce yourself!
          </p>
          <button className={styles.contactButton}>Contact With Us →</button>
        </div>

        {/* Useful Links Section */}
        <div className={styles.linkSection}>
          <h3 className={styles.sectionTitle}>Useful Links</h3>
          <ul className={styles.linkList}>
            <li>
              <a href="#marketplace">Marketplace</a>
            </li>
            <li>
              <a href="#kindergarten">kindergarten</a>
            </li>
            <li>
              <a href="#university">University</a>
            </li>
            <li>
              <a href="#gym">GYM Coaching</a>
            </li>
            <li>
              <a href="#faq">FAQ</a>
            </li>
          </ul>
        </div>

        {/* Our Company Section */}
        <div className={styles.linkSection}>
          <h3 className={styles.sectionTitle}>Our Company</h3>
          <ul className={styles.linkList}>
            <li>
              <a href="#contact">Contact Us</a>
            </li>
            <li>
              <a href="#teacher">Become Teacher</a>
            </li>
            <li>
              <a href="#blog">Blog</a>
            </li>
            <li>
              <a href="#instructor">Instructor</a>
            </li>
            <li>
              <a href="#events">Events</a>
            </li>
          </ul>
        </div>

        {/* Get Contact Section */}
        <div className={styles.contactSection}>
          <h3 className={styles.sectionTitle}>Get Contact</h3>
          <div className={styles.contactInfo}>
            <p>
              <strong>Phone:</strong> (406) 555-0120
            </p>
            <p>
              <strong>E-mail:</strong> rainbow@example.com
            </p>
            <p>
              <strong>Location:</strong> North America, USA
            </p>
          </div>
          <div className={styles.socialIcons}>
            <a href="#facebook" aria-label="Facebook">
              <img
                src="https://cdn-icons-png.flaticon.com/512/733/733547.png"
                alt="Facebook"
              />
            </a>
            <a href="#twitter" aria-label="Twitter">
              <img
                src="https://cdn-icons-png.flaticon.com/512/733/733579.png"
                alt="Twitter"
              />
            </a>
            <a href="#instagram" aria-label="Instagram">
              <img
                src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png"
                alt="Instagram"
              />
            </a>
            <a href="#linkedin" aria-label="LinkedIn">
              <img
                src="https://cdn-icons-png.flaticon.com/512/174/174857.png"
                alt="LinkedIn"
              />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className={styles.bottomBar}>
        <div className={styles.bottomContainer}>
          <p className={styles.copyright}>
            Copyright © 2025 <strong>Rainbow-Themes.</strong> All Rights
            Reserved
          </p>
          <div className={styles.bottomLinks}>
            <a href="#terms">Terms of service</a>
            <a href="#privacy">Privacy policy</a>
            <a href="#subscription">Subscription</a>
            <a href="#login">Login & Register</a>
          </div>
        </div>
      </div>

      
    </footer>
  );
};

export default Footer;
