import React, { useState, useEffect, useRef } from "react";
import styles from "./CourseDetails.module.css";
import courseData from "../CourseData/CourseData";
const CourseDetails = () => {
  const courseId = 1;
  const course = courseData[courseId];

  const [activeTab, setActiveTab] = useState("overview");
  const [expandedSections, setExpandedSections] = useState({});
  const [isTabsFixed, setIsTabsFixed] = useState(false);
  const tabsRef = useRef(null);
  const tabsContainerRef = useRef(null);
  const sectionsRef = useRef({});
  const lastSectionRef = useRef(null);

  const tabs = [
    { key: "overview", label: "Overview" },
    { key: "content", label: "Course Content" },
    { key: "details", label: "Details" },
    { key: "instructor", label: "Instructor" },
    { key: "review", label: "Review" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (!tabsContainerRef.current || !lastSectionRef.current) return;

      const tabsContainerTop =
        tabsContainerRef.current.getBoundingClientRect().top;
      const lastSectionBottom =
        lastSectionRef.current.getBoundingClientRect().bottom;
      const windowHeight = window.innerHeight;

      // Fix tabs when container reaches top
      if (tabsContainerTop <= 0 && lastSectionBottom > windowHeight) {
        setIsTabsFixed(true);
      } else {
        setIsTabsFixed(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check initial state

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observers = [];
    const observerOptions = {
      root: null,
      rootMargin: "-100px 0px -60% 0px",
      threshold: 0,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveTab(entry.target.id);
        }
      });
    };

    tabs.forEach((tab) => {
      const element = sectionsRef.current[tab.key];
      if (element) {
        const observer = new IntersectionObserver(
          observerCallback,
          observerOptions
        );
        observer.observe(element);
        observers.push(observer);
      }
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  const scrollToSection = (sectionKey) => {
    const element = sectionsRef.current[sectionKey];
    if (element) {
      const tabsHeight = tabsRef.current?.offsetHeight || 0;
      const elementPosition =
        element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - tabsHeight - 20;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const toggleSection = (index) => {
    setExpandedSections((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        className={
          i < Math.floor(rating) ? styles.starFilled : styles.starEmpty
        }
      >
        ★
      </span>
    ));
  };

  if (!course) {
    return <div className={styles.notFound}>Course not found</div>;
  }

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <div className={styles.content}>
          {/* Left Content */}
          <div className={styles.leftContent}>
            {/* Tabs Container */}
            <div ref={tabsContainerRef} className={styles.tabsContainer}>
              <div
                ref={tabsRef}
                className={`${styles.tabs} ${
                  isTabsFixed ? styles.tabsFixed : ""
                }`}
              >
                <div className={styles.tabsInner}>
                  {tabs.map((tab) => (
                    <button
                      key={tab.key}
                      onClick={() => scrollToSection(tab.key)}
                      className={`${styles.tab} ${
                        activeTab === tab.key ? styles.tabActive : ""
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Overview Section */}
            <section
              id="overview"
              ref={(el) => (sectionsRef.current["overview"] = el)}
              className={styles.section}
            >
              <h2 className={styles.sectionTitle}>What you'll learn</h2>
              <p className={styles.paragraph}>
                {course.details.overviewParagraph}
              </p>

              <div className={styles.learningGrid}>
                {course.details.whatYouWillLearn.map((item, index) => (
                  <div key={index} className={styles.learningItem}>
                    <span className={styles.checkmark}>✓</span>
                    <span className={styles.learningText}>{item}</span>
                  </div>
                ))}
              </div>

              <p className={styles.paragraphSecondary}>
                {course.details.loremText}
              </p>
            </section>

            {/* Course Content Section */}
            <section
              id="content"
              ref={(el) => (sectionsRef.current["content"] = el)}
              className={styles.section}
            >
              <h2 className={styles.sectionTitle}>Course Content</h2>
              <div className={styles.courseContentList}>
                {course.details.courseContent.map((section, index) => (
                  <div key={index} className={styles.accordion}>
                    <button
                      onClick={() => toggleSection(index)}
                      className={styles.accordionHeader}
                    >
                      <span>{section.title}</span>
                      <span
                        className={`${styles.accordionIcon} ${
                          expandedSections[index]
                            ? styles.accordionIconExpanded
                            : ""
                        }`}
                      >
                        ▶
                      </span>
                    </button>
                    {expandedSections[index] && (
                      <ul className={styles.accordionContent}>
                        {section.lessons.map((lesson, lessonIndex) => (
                          <li
                            key={lessonIndex}
                            className={styles.lessonItem}
                            style={{
                              borderBottom:
                                lessonIndex < section.lessons.length - 1
                                  ? "1px solid #f3f4f6"
                                  : "none",
                            }}
                          >
                            {lesson}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Details Section */}
            <section
              id="details"
              ref={(el) => (sectionsRef.current["details"] = el)}
              className={styles.section}
            >
              <h2 className={styles.sectionTitle}>Course Details</h2>
              <div className={styles.detailsGrid}>
                <div className={styles.detailItem}>
                  <strong>Duration:</strong> {course.duration}
                </div>
                <div className={styles.detailItem}>
                  <strong>Lectures:</strong> {course.lectures}
                </div>
                <div className={styles.detailItem}>
                  <strong>Skill Level:</strong> {course.skillLevel}
                </div>
                <div className={styles.detailItem}>
                  <strong>Language:</strong> {course.language}
                </div>
                <div className={styles.detailItem}>
                  <strong>Enrolled:</strong> {course.enrolled} students
                </div>
              </div>
              <p className={styles.paragraphSecondary}>
                {course.details.loremText}
              </p>
            </section>

            {/* Instructor Section */}
            <section
              id="instructor"
              ref={(el) => (sectionsRef.current["instructor"] = el)}
              className={styles.section}
            >
              <h2 className={styles.sectionTitle}>Instructor</h2>
              <div className={styles.instructorCard}>
                <div className={styles.instructorAvatar}>
                  {course.details.instructor.name.charAt(0)}
                </div>
                <div className={styles.instructorInfo}>
                  <h3 className={styles.instructorName}>
                    {course.details.instructor.name}
                  </h3>
                  <p className={styles.instructorTitle}>
                    {course.details.instructor.title}
                  </p>
                  <div className={styles.instructorStats}>
                    <span className={styles.instructorRating}>
                      {renderStars(course.details.instructor.rating)}{" "}
                      {course.details.instructor.rating}
                    </span>
                    <span>
                      {course.details.instructor.students.toLocaleString()}{" "}
                      Students
                    </span>
                    <span>{course.details.instructor.courses} Courses</span>
                  </div>
                  <p className={styles.instructorBio}>
                    {course.details.instructor.bio}
                  </p>
                </div>
              </div>
            </section>

            {/* Review Section */}
            <section
              id="review"
              ref={(el) => {
                sectionsRef.current["review"] = el;
                lastSectionRef.current = el;
              }}
              className={styles.section}
            >
              <h2 className={styles.sectionTitle}>Student Reviews</h2>
              <div className={styles.reviewsList}>
                {course.details.reviewsSection.map((review, index) => (
                  <div key={index} className={styles.reviewCard}>
                    <div className={styles.reviewHeader}>
                      <div className={styles.reviewAvatar}>
                        {review.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className={styles.reviewName}>{review.name}</h4>
                        <div className={styles.reviewMeta}>
                          {renderStars(review.rating)}
                          <span className={styles.reviewDate}>
                            {review.date}
                          </span>
                        </div>
                      </div>
                    </div>
                    <p className={styles.reviewComment}>{review.comment}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Sidebar */}
          <aside className={styles.sidebar}>
            <div className={styles.sidebarCard}>
              <div className={styles.priceSection}>
                <div className={styles.priceGroup}>
                  <span className={styles.price}>${course.price}</span>
                  <span className={styles.oldPrice}>${course.oldPrice}</span>
                </div>
                <span className={styles.daysLeft}>
                  ⏰ {course.daysLeft} days left!
                </span>
              </div>

              <button className={styles.btnPrimary}>Add to Cart</button>
              <button className={styles.btnSecondary}>Buy Now</button>

              <div className={styles.guarantee}>
                🔄 30-Day Money-Back Guarantee
              </div>

              <div className={styles.stats}>
                {[
                  { label: "Start Date", value: course.duration },
                  { label: "Enrolled", value: course.enrolled },
                  { label: "Lectures", value: course.lectures },
                  { label: "Skill Level", value: course.skillLevel },
                  { label: "Language", value: course.language },
                ].map((stat, index) => (
                  <div key={index} className={styles.statItem}>
                    <span className={styles.statLabel}>{stat.label}</span>
                    <span className={styles.statValue}>{stat.value}</span>
                  </div>
                ))}
              </div>

              <button className={styles.btnShowMore}>Show More ▼</button>

              <div className={styles.socialButtons}>
                {["📘", "🐦", "📷", "💼"].map((icon, index) => (
                  <button key={index} className={styles.socialButton}>
                    {icon}
                  </button>
                ))}
              </div>

              <p className={styles.contactText}>For details about the course</p>
              <a href="tel:+444555666777" className={styles.contactLink}>
                📞 Call Us: +444 555 666 777
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;
