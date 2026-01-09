import { useState, useEffect } from "react";
import styles from "./Hero.module.css";
import Student from "../../assets/Images/HeroSection/Student.png";

const Hero = () => {
  const [currentCard, setCurrentCard] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [startY, setStartY] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const courses = [
    {
      id: 1,
      title: "React",
      instructor: "ELIANA ELENA",
      lessons: 12,
      students: 50,
      description:
        "It is a long established fact that a reader will be distracted.",
      reviews: 15,
      price: 70,
      oldPrice: 120,
      tag: "40% Off",
    },
    {
      id: 2,
      title: "JavaScript",
      instructor: "JOHN SMITH",
      lessons: 18,
      students: 75,
      description: "Master the fundamentals of modern JavaScript programming.",
      reviews: 22,
      price: 85,
      oldPrice: 140,
      tag: "40% Off",
    },
    {
      id: 3,
      title: "Python",
      instructor: "SARAH JONES",
      lessons: 24,
      students: 120,
      description:
        "Learn Python from basics to advanced data science concepts.",
      reviews: 35,
      price: 95,
      oldPrice: 160,
      tag: "40% Off",
    },
  ];

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 900);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleTouchStart = (e) => {
    setIsDragging(true);
    setStartX(e.touches[0].clientX);
    setStartY(e.touches[0].clientY);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;

    const currentX = e.touches[0].clientX;
    const currentY = e.touches[0].clientY;
    const diffX = startX - currentX;
    const diffY = startY - currentY;

    // Only swipe if horizontal movement is greater than vertical
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
      if (diffX > 0) {
        // Swipe left - next card
        setCurrentCard((prev) => (prev + 1) % courses.length);
      } else {
        // Swipe right - previous card
        setCurrentCard((prev) => (prev - 1 + courses.length) % courses.length);
      }
      setIsDragging(false);
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  const handleMouseDown = (e) => {
    if (isMobile) return;
    setIsDragging(true);
    setStartX(e.pageX);
  };

  const handleMouseMove = (e) => {
    if (!isDragging || isMobile) return;
    const x = e.pageX;
    const walk = (startX - x) * 2;
    if (Math.abs(walk) > 100) {
      if (walk > 0) {
        setCurrentCard((prev) => (prev + 1) % courses.length);
      } else {
        setCurrentCard((prev) => (prev - 1 + courses.length) % courses.length);
      }
      setIsDragging(false);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const getCardPosition = (index) => {
    const position = (index - currentCard + courses.length) % courses.length;

    if (isMobile) {
      // Mobile stacking effect
      return {
        transform: `translateY(${position * 20}px) scale(${
          1 - position * 0.08
        })`,
        zIndex: courses.length - position,
        opacity: position < 3 ? 1 : 0,
      };
    } else {
      // Desktop effect
      return {
        transform: `translateX(${position * 15}px) translateY(${
          position * 8
        }px) scale(${1 - position * 0.05}) rotate(${position * 2}deg)`,
        zIndex: courses.length - position,
        opacity: position < 3 ? 1 : 0,
      };
    }
  };

  return (
    <div className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.leftContent}>
          <div className={styles.badge}>🏆 The Leader in Online Learning</div>

          <h1 className={styles.heading}>
            Build The Skills
            <br />
            To Drive Your
            <br />
            Career.
          </h1>

          <p className={styles.paragraph}>
            Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet
            sint. <strong>Velit officia consequat.</strong>
          </p>

          <button className={styles.ctaButton}>
            View Course
            <i className="fi fi-rr-arrow-right"></i>
          </button>
        </div>

        <div className={styles.centerContent}>
          <div className={styles.imageWrapper}>
            <img src={Student} alt="Student" className={styles.studentImage} />
            <div className={styles.pinkBlob}></div>
          </div>
        </div>

        <div className={styles.rightContent}>
          <div
            className={styles.carouselWrapper}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div className={styles.carouselTrack}>
              {courses.map((course, index) => {
                const position =
                  (index - currentCard + courses.length) % courses.length;
                return (
                  <div
                    key={course.id}
                    className={`${styles.courseCard} ${
                      position === 0 ? styles.active : ""
                    }`}
                    style={getCardPosition(index)}
                  >
                    <div className={styles.cardHeader}>
                      <img
                        src={`https://images.unsplash.com/photo-${
                          1517486808000 + index
                        }000-0c55bd027a6a?w=400&h=200&fit=crop`}
                        alt={course.title}
                        className={styles.cardImage}
                      />
                      <div className={styles.cardOverlay}>
                        <div className={styles.cardTop}>
                          <span className={styles.dateRange}>
                          </span>
                          <span className={styles.discount}>{course.tag}</span>
                        </div>
                       
                        <p className={styles.instructor}>
                          Course by
                          <br />
                          {course.instructor}
                        </p>
                      
                      </div>
                    </div>

                    <div className={styles.cardBody}>
                      <div className={styles.cardMeta}>
                        <span className={styles.metaItem}>
                          <i className="fi fi-rr-book-alt"></i> {course.lessons}{" "}
                          Lessons
                        </span>
                        <span className={styles.metaItem}>
                          <i className="fi fi-rr-users-alt"></i>{" "}
                          {course.students} Students
                        </span>
                      </div>

                      <h4 className={styles.courseTitle}>{course.title}</h4>
                      <p className={styles.courseDesc}>{course.description}</p>

                      <div className={styles.rating}>
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className={styles.star}>
                            ⭐
                          </span>
                        ))}
                        <span className={styles.reviewCount}>
                          ({course.reviews} Reviews)
                        </span>
                      </div>

                      <div className={styles.cardFooter}>
                        <div className={styles.pricing}>
                          <span className={styles.currentPrice}>
                            ${course.price}
                          </span>
                          <span className={styles.oldPrice}>
                            ${course.oldPrice}
                          </span>
                        </div>
                        <a href="#" className={styles.learnMore}>
                          Learn More <i className="fi fi-rr-arrow-right"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className={styles.dots}>
              {courses.map((_, index) => (
                <button
                  key={index}
                  className={`${styles.dot} ${
                    index === currentCard ? styles.activeDot : ""
                  }`}
                  onClick={() => setCurrentCard(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
