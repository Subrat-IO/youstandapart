import React, { useState, useEffect } from "react";
import styles from "./CourseSection.module.css";

const coursesData = [
  {
    id: 1,
    title: "React Front To Back",
    instructor: "Juliana Bleda",
    rating: 5,
    reviews: 15,
    lessons: 20,
    students: 30,
    price: 60,
    originalPrice: 120,
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&h=350&fit=crop",
    bgGradient: "linear-gradient(135deg, #FFB5C5 0%, #FFA5B5 100%)",
  },
  {
    id: 2,
    title: "Data Science Essentials",
    instructor: "Juliana Bleda",
    rating: 5,
    reviews: 15,
    lessons: 20,
    students: 30,
    price: 50,
    originalPrice: 80,
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=350&fit=crop",
    bgGradient: "linear-gradient(135deg, #A78BFA 0%, #7C6FD9 100%)",
  },
  {
    id: 3,
    title: "PHP Beginner + Advanced",
    instructor: "Muhammad Bali",
    rating: 5,
    reviews: 15,
    lessons: 10,
    students: 30,
    price: 20,
    originalPrice: 43,
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&h=350&fit=crop",
    bgGradient: "linear-gradient(135deg, #81E6D9 0%, #38B2AC 100%)",
  },
  {
    id: 4,
    title: "JavaScript Modern ES6 Mastery",
    instructor: "Emma Wilson",
    rating: 5,
    reviews: 4,
    lessons: 13,
    students: 26,
    price: 53,
    originalPrice: 45,
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&h=350&fit=crop",
    bgGradient: "linear-gradient(135deg, #FBD38D 0%, #ED8936 100%)",
  },
];

const fullCoursesData = [...Array(6)].flatMap(() => coursesData).slice(0, 24);

const CourseCard = ({ course, index }) => {
  return (
    <div
      className={styles.courseCard}
      style={{ "--delay": `${index * 0.1}s` }} // Custom property for CSS
    >
      <div
        className={styles.thumbnailArea}
        style={{ background: course.bgGradient }}
      >
        <img src={course.image} alt="" className={styles.instructorImg} />
        <div className={styles.decoCircle}></div>
      </div>

      <div className={styles.cardContent}>
        <div className={styles.ratingRow}>
          <div className={styles.stars}>
            {[...Array(5)].map((_, i) => (
              <span key={i} className={styles.star}>
                ★
              </span>
            ))}
            <span className={styles.reviewCount}>
              ({course.reviews} Reviews)
            </span>
          </div>
          <button className={styles.bookmarkBtn}>
            <i className="fi fi-rr-bookmark"></i>
          </button>
        </div>

        <h3 className={styles.courseTitle}>{course.title}</h3>

        <div className={styles.metaInfo}>
          <span>
            <i className="fi fi-rr-book-alt"></i> {course.lessons} Lessons
          </span>
          <span>
            <i className="fi fi-rr-users"></i> {course.students} Students
          </span>
        </div>

        <div className={styles.cardFooter}>
          <div className={styles.pricing}>
            <span className={styles.currentPrice}>${course.price}</span>
            <span className={styles.oldPrice}>${course.originalPrice}</span>
          </div>
          <button className={styles.learnMore}>
            Learn More <i className="fi fi-rr-arrow-right"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

const CourseSection = () => {
  const [showAll, setShowAll] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const initialLimit = isMobile ? 4 : 12;
  const displayedCourses = showAll
    ? fullCoursesData
    : fullCoursesData.slice(0, initialLimit);

  return (
    <section className={styles.courseSectionWrapper}>
      <div className={styles.gridContainer}>
        {displayedCourses.map((course, index) => (
          <CourseCard key={index} course={course} index={index} />
        ))}
      </div>

      {!showAll && (
        <div className={styles.buttonCenter}>
          <button
            className={styles.viewMoreBtn}
            onClick={() => setShowAll(true)}
          >
            View More Courses
            <i className="fi fi-rr-refresh"></i>
          </button>
        </div>
      )}
    </section>
  );
};

export default CourseSection;
