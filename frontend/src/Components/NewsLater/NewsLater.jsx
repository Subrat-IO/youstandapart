import React, { useState, useEffect, useRef } from "react";
import styles from "./Newslater.module.css";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [trainedCount, setTrainedCount] = useState(0);
  const [certifiedCount, setCertifiedCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef(null);

  // Intersection Observer for scroll animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            animateCount(setTrainedCount, 500, 2000);
            animateCount(setCertifiedCount, 100, 2000);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, [hasAnimated]);

  // Counter animation function
  const animateCount = (setter, target, duration) => {
    const startTime = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const currentCount = Math.floor(progress * target);
      setter(currentCount);

      if (progress === 1) {
        clearInterval(timer);
      }
    }, 16);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Subscribed with email:", email);
    alert("Thank you for subscribing!");
    setEmail("");
  };

  return (
    <section className={styles.newsletter} ref={sectionRef}>
      {/* Animated Background Dots */}
      <div className={styles.dotsContainer}>
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className={styles.dot}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className={styles.container}>
        {/* Header Section */}
        <div className={styles.header}>
          <div className={styles.badge}>GET LATEST HISTUDY UPDATE</div>
          <h2 className={styles.title}>Subscribe Our Newsletter</h2>
          <p className={styles.description}>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ipsam
            explicabo sit est eos earum reprehenderit inventore nam autem
            corrupti rerum!
          </p>
        </div>

        {/* Subscribe Form */}
        <form className={styles.subscribeForm} onSubmit={handleSubmit}>
          <div className={styles.inputWrapper}>
            <input
              type="email"
              placeholder="Enter Your E-Mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={styles.emailInput}
              required
            />
            <button type="submit" className={styles.subscribeButton}>
              Subscribe →
            </button>
          </div>
        </form>

        <p className={styles.subtext}>No ads, No trails, No commitments</p>

        {/* Stats Section */}
        <div className={styles.statsContainer}>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>{trainedCount}+</div>
            <div className={styles.statTitle}>Successfully Trained</div>
            <div className={styles.statSubtitle}>Learners & counting</div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statNumber}>{certifiedCount}+</div>
            <div className={styles.statTitle}>Certification Students</div>
            <div className={styles.statSubtitle}>Online Course</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
