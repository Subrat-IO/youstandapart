import React, { useState, useEffect, useRef } from "react";
import styles from "./StatSection.module.css";

const StatItem = ({ icon, targetNumber, title, suffix = "+" }) => {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const itemRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.5 }
    );

    if (itemRef.current) observer.observe(itemRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;
    let start = 0;
    const end = parseInt(targetNumber.replace(/,/g, ""));
    const duration = 2000;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [hasStarted, targetNumber]);

  return (
    <div className={styles.statCard} ref={itemRef}>
      <div className={styles.iconWrapper}>
        <img src={icon} alt={title} className={styles.icon} />
      </div>
      <h2 className={styles.number}>
        {count.toLocaleString()}
        {suffix}
      </h2>
      <p className={styles.label}>{title}</p>
    </div>
  );
};

const StatSection = () => {
  const stats = [
    {
      id: 1,
      targetNumber: "500",
      title: "LEARNERS & COUNTING",
      icon: "https://cdn-icons-png.flaticon.com/512/3135/3135810.png",
    },
    {
      id: 2,
      targetNumber: "800",
      title: "COURSES & VIDEO",
      icon: "https://cdn-icons-png.flaticon.com/512/3043/3043210.png",
    },
    {
      id: 3,
      targetNumber: "1000",
      title: "CERTIFIED STUDENTS",
      icon: "https://cdn-icons-png.flaticon.com/512/2436/2436702.png",
    },
    {
      id: 4,
      targetNumber: "100",
      title: "CERTIFIED STUDENTS",
      icon: "https://cdn-icons-png.flaticon.com/512/1534/1534938.png",
    },
  ];

  return (
    <div className={styles.parallaxWrapper}>
      <div className={styles.parallaxBg}>
        <div className={styles.overlay}>
          <div className={styles.grid}>
            {stats.map((stat, index) => (
              <React.Fragment key={stat.id}>
                <StatItem {...stat} />
                {index < stats.length - 1 && (
                  <div className={styles.divider}></div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatSection;
