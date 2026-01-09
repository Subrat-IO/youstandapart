import React from "react";
import styles from "./KnowMore.module.css";

const KnowMore = () => {
  return (
    <section className={styles.aboutSection}>
      <div className={styles.container}>
        {/* Left Side - Image Grid */}
        <div className={styles.imageGrid}>
          <div className={`${styles.imageBox} ${styles.box1}`}>
            <img
              src="https://picsum.photos/400/490?random=1"
              alt="category"
              className={styles.image}
            />
          </div>

          <div className={`${styles.imageBox} ${styles.box2}`}>
            <img
              src="https://picsum.photos/280/250?random=2"
              alt="category"
              className={styles.image}
            />
          </div>

          <div className={`${styles.imageBox} ${styles.box3}`}>
            <img
              src="https://picsum.photos/490/500?random=3"
              alt="category"
              className={styles.image}
            />
          </div>
        </div>

        {/* Right Side - Content */}
        <div className={styles.content}>
          <div className={styles.badge}>KNOW ABOUT US</div>

          <h2 className={styles.title}>Know About Histudy Learning Platform</h2>

          <p className={styles.description}>
            Far far away, behind the word mountains, far from the countries
            Vokalia and Consonantia, there live the blind texts. Separated they
            live in Bookmarksgrove right at the coast of the Semantics, a large
            language ocean.
          </p>

          {/* Features */}
          <div className={styles.features}>
            <div className={styles.feature}>
              <div className={`${styles.iconBox} ${styles.iconPink}`}>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </div>
              <div className={styles.featureContent}>
                <h3 className={styles.featureTitle}>Flexible Classes</h3>
                <p className={styles.featureText}>
                  It is a long established fact that a reader will be distracted
                  by this on readable content of when looking at its layout.
                </p>
              </div>
            </div>

            <div className={styles.feature}>
              <div className={`${styles.iconBox} ${styles.iconBlue}`}>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                  <line x1="8" y1="21" x2="16" y2="21" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
              </div>
              <div className={styles.featureContent}>
                <h3 className={styles.featureTitle}>Learn From Anywhere</h3>
                <p className={styles.featureText}>
                  Sed distinctio repudiandae eos recusandae laborum eaque non
                  eius iure suscipit laborum eaque non eius iure suscipit.
                </p>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <button className={styles.ctaButton}>
            More About Us
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default KnowMore;
