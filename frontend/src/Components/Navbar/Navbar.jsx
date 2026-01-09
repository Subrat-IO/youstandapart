import React, { useState, useEffect } from "react";
import styles from "./Navbar.module.css";
import Logo from "../../assets/Logos/Logo.png";

const Navbar = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showTopBar, setShowTopBar] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > 50) {
        setIsScrolled(true);
        setShowTopBar(false);
      } else {
        setIsScrolled(false);
        setShowTopBar(true);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { name: "Home", hasDropdown: true },
    { name: "Courses", hasDropdown: true },
    { name: "Dashboard", hasDropdown: true },
    { name: "Pages", hasDropdown: true },
    { name: "Elements", hasDropdown: true },
    { name: "Blog", hasDropdown: true },
  ];

  return (
    <>
      {/* Top Bar */}
      <div className={`${styles.topBar} ${!showTopBar ? styles.hidden : ""}`}>
        <div className={styles.topBarContent}>
          <div className={styles.topBarLeft}>
            
           
            <span className={styles.topBarItem}>
              <i className="fi fi-rr-phone-call"></i> +1-202-555-0174
            </span>
          </div>
          <div className={styles.topBarCenter}>
            <span className={styles.hotBadge}>Hot</span>
            <span className={styles.promoText}>
              <i className="fi fi-rr-hand-wave"></i> Intro price. Get Histudy
              for Big Sale -95% off.
            </span>
          </div>
          <div className={styles.topBarRight}>
            <a href="#" className={styles.socialIcon}>
              <i className="fi fi-brands-facebook"></i>
            </a>
            <a href="#" className={styles.socialIcon}>
              <i className="fi fi-brands-twitter"></i>
            </a>
            <a href="#" className={styles.socialIcon}>
              <i className="fi fi-brands-linkedin"></i>
            </a>
            <a href="#" className={styles.socialIcon}>
              <i className="fi fi-brands-instagram"></i>
            </a>
           
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ""}`}>
        <div className={styles.navContent}>
          {/* Logo */}
          <div className={styles.logoContainer}>
            <img src={Logo} alt="hiStudy" className={styles.logo} />
          </div>

          {/* Category Button */}
          <button className={styles.categoryBtn}>
            <i className="fi fi-rr-apps"></i> Category
          </button>

          {/* Desktop Menu */}
          <ul className={styles.navMenu}>
            {menuItems.map((item, index) => (
              <li
                key={index}
                className={styles.navItem}
                onMouseEnter={() => setActiveDropdown(item.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <a href="#" className={styles.navLink}>
                  {item.name}
                  {item.hasDropdown && (
                    <i
                      className={`fi fi-rr-angle-small-down ${styles.arrow} ${
                        activeDropdown === item.name ? styles.arrowUp : ""
                      }`}
                    ></i>
                  )}
                </a>
                {item.hasDropdown && activeDropdown === item.name && (
                  <div className={styles.dropdown}>
                    <a href="#" className={styles.dropdownItem}>
                      <i className="fi fi-rr-document"></i> Option 1
                    </a>
                    <a href="#" className={styles.dropdownItem}>
                      <i className="fi fi-rr-folder"></i> Option 2
                    </a>
                    <a href="#" className={styles.dropdownItem}>
                      <i className="fi fi-rr-settings"></i> Option 3
                    </a>
                  </div>
                )}
              </li>
            ))}
          </ul>

          {/* Right Side Icons */}
          <div className={styles.navRight}>
            {/* <button className={styles.iconBtn}>
              <i className="fi fi-rr-search"></i>
            </button>
            <button className={styles.iconBtn}>
              <i className="fi fi-rr-shopping-cart"></i>
              <span className={styles.badge}>4</span>
            </button> */}
            {/* <button className={styles.iconBtn}>
              <i className="fi fi-rr-user"></i> Admin
            </button> */}
            <button className={styles.enrollBtn}>
              <span className={styles.enrollText}>Enroll Now</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className={styles.mobileToggle}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <i className="fi fi-rr-menu-burger"></i>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className={styles.mobileMenu}>
            {menuItems.map((item, index) => (
              <div key={index} className={styles.mobileMenuItem}>
                <a href="#" className={styles.mobileMenuLink}>
                  {item.name}
                  {item.hasDropdown && (
                    <i className="fi fi-rr-angle-small-right"></i>
                  )}
                </a>
              </div>
            ))}
          </div>
        )}
      </nav>

     
    </>
  );
};

export default Navbar;
