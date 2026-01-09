import React from "react";
import styles from "./CourseHero.module.css";

const CourseHero = () => {
  return (
    <div className={styles.container}>
      <div className={styles.breadcrumb}>
        <a href="/" className={styles.breadcrumbLink}>
          Home
        </a>
        <span className={styles.breadcrumbSeparator}>›</span>
        <span className={styles.breadcrumbCurrent}>Web Development</span>
      </div>

      <div className={styles.contentWrapper}>
        <div className={styles.leftContent}>
          <div className={styles.enrollmentBadge}>
            <div className={styles.avatarGroup}>
              <img
                src="https://i.pravatar.cc/150?img=1"
                alt="Student"
                className={styles.avatar}
              />
              <img
                src="https://i.pravatar.cc/150?img=2"
                alt="Student"
                className={styles.avatar}
              />
              <img
                src="https://i.pravatar.cc/150?img=3"
                alt="Student"
                className={styles.avatar}
              />
            </div>
            <div className={styles.enrollmentText}>
              <span className={styles.enrollmentCount}>2,364</span>
              <span className={styles.enrollmentLabel}>Students Enrolled</span>
            </div>
          </div>

          <h1 className={styles.title}>Basics of Histudy Theme Setup</h1>

          <p className={styles.description}>
            Orem Ipsum is that it has a more-or-less normal distribution of
            letters.
          </p>

          <div className={styles.metaInfo}>
            <div className={styles.metaItem}>
              <svg
                className={styles.icon}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
              <span className={styles.metaText}>
                by <strong>Rainbow Themes</strong>
              </span>
            </div>

            <div className={styles.metaItem}>
              <svg
                className={styles.icon}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
              <span className={styles.metaText}>March 16, 2024</span>
            </div>

            <div className={styles.metaItem}>
              <svg
                className={styles.icon}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path>
              </svg>
            </div>

            <div className={styles.rating}>
              <div className={styles.stars}>
                <span className={styles.star}>★</span>
                <span className={styles.star}>★</span>
                <span className={styles.star}>★</span>
                <span className={styles.star}>★</span>
                <span className={styles.star}>★</span>
              </div>
              <span className={styles.reviewText}>(84 Reviews)</span>
            </div>
          </div>
        </div>

        <div className={styles.videoWrapper}>
          <iframe
            width="500"
            height="300"
            src="https://www.youtube.com/embed/dQw4w9WgXcQ"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className={styles.videoIframe}
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default CourseHero;
