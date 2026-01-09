import React from "react";
import styles from "./Categories.module.css";

const categories = [
  {
    id: 1,
    title: "Web Design",
    count: "120 Courses",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200",
  },
  {
    id: 2,
    title: "Graphic Design",
    count: "95 Courses",
    image:
      "https://images.unsplash.com/photo-1559028012-481c04fa702d?q=80&w=1200",
  },
  {
    id: 3,
    title: "Personal Development",
    count: "60 Courses",
    image:
      "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=1200",
  },
  {
    id: 4,
    title: "IT and Software",
    count: "200 Courses",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200",
  },
];

const CourseCategories = () => {
  return (
    <section className={styles.wrapper}>
      <div className={styles.header}>
        <span className={styles.badge}>Course Categories</span>
        <h2 className={styles.title}>
          <i className="fi fi-rr-graduation-cap"></i> Explore Our Most <br />{" "}
          Popular Fields
        </h2>
      </div>

      <div className={styles.grid}>
        {categories.map((cat) => (
          <div className={styles.card} key={cat.id}>
            <img src={cat.image} alt={cat.title} className={styles.bg} />
            <div className={styles.cardBody}>
              <h3 className={styles.cardTitle}>{cat.title}</h3>
              <p className={styles.count}>
                <i className="fi fi-rr-book"></i> {cat.count}
              </p>
              <i className={`fi fi-rr-arrow-small-right ${styles.arrow}`}></i>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.bottom}>
        <button className={styles.moreBtn}>Explore More Categories</button>
      </div>
    </section>
  );
};

export default CourseCategories;
