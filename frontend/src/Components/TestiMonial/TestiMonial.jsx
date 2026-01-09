import React from "react";
import styles from "./Testimonial.module.css";

const TestimonialCard = ({
  logo,
  platform,
  text,
  name,
  role,
  gradientClass,
}) => (
  <div className={`${styles.card} ${styles[gradientClass]}`}>
    <div className={styles.cardHeader}>
      <div className={styles.iconWrapper}>
        <img src={logo} alt={platform} className={styles.icon} />
      </div>
    </div>

    <h3 className={styles.platform}>{platform}</h3>
    <p className={styles.text}>{text}</p>

    <div className={styles.authorSection}>
      <div className={styles.avatar}>
        <span className={styles.avatarText}>{name.charAt(0)}</span>
      </div>
      <div>
        <div className={styles.authorName}>{name}</div>
        <div className={styles.authorRole}>{role}</div>
      </div>
    </div>
  </div>
);

const StudentTestimonials = () => {
  const testimonials1 = [
    {
      logo: "https://cdn-icons-png.flaticon.com/512/733/733547.png",
      platform: "Facebook",
      text: "After the launch, vulputate at sapien sit amet, auctor iaculis lorem. In vel nerid rerit nisl. Vestibulum eget risus velit.",
      name: "Martha Maldonado",
      role: "CEO",
      gradientClass: "gradientPurpleBlue",
    },
    {
      logo: "https://cdn-icons-png.flaticon.com/512/2991/2991148.png",
      platform: "Google",
      text: "Histudy education, vulputate at sapien sit amet, auctor iaculis lorem. In vel nerid rerit nisl. Vestibulum eget risus velit.",
      name: "Michael D.",
      role: "CEO",
      gradientClass: "gradientBlueIndigo",
    },
    {
      logo: "https://cdn-icons-png.flaticon.com/512/174/174857.png",
      platform: "Yelp",
      text: "Our educational, vulputate at sapien sit amet, auctor iaculis lorem. In vel nerid rerit nisl. Vestibulum eget risus velit.",
      name: "Valerie J.",
      role: "CEO",
      gradientClass: "gradientVioletIndigo",
    },
    {
      logo: "https://cdn-icons-png.flaticon.com/512/733/733547.png",
      platform: "LinkedIn",
      text: "People says about, vulputate at sapien sit amet, auctor iaculis lorem. In vel nerid rerit nisl. Vestibulum eget risus velit.",
      name: "Hannah R.",
      role: "CEO",
      gradientClass: "gradientBlueSky",
    },
  ];

  const testimonials2 = [
    {
      logo: "https://cdn-icons-png.flaticon.com/512/5968/5968841.png",
      platform: "Bing",
      text: "Scout, vulputate at sapien sit auctor iaculis lorem. In vel nerid rerit nisl. Vestibulum eget risus velit.",
      name: "Hannah R.",
      role: "CEO",
      gradientClass: "gradientPurpleViolet",
    },
    {
      logo: "https://cdn-icons-png.flaticon.com/512/5968/5968958.png",
      platform: "HubSpot",
      text: "Like this histudy, vulputate at sapien sit amet, auctor iaculis lorem. In vel nerid rerit nisl. Vestibulum eget risus velit.",
      name: "Pearl B. Hill",
      role: "Marketing",
      gradientClass: "gradientIndigoBlue",
    },
    {
      logo: "https://cdn-icons-png.flaticon.com/512/174/174857.png",
      platform: "Yelp",
      text: "Educational template, vulputate at sapien sit amet, auctor iaculis lorem. In vel nerid rerit nisl. Vestibulum eget risus velit.",
      name: "Mandy F. Wood",
      role: "SR Designer",
      gradientClass: "gradientVioletPurple",
    },
    {
      logo: "https://cdn-icons-png.flaticon.com/512/5968/5968841.png",
      platform: "Microsoft",
      text: "Online learning, vulputate at sapien sit amet, auctor iaculis lorem. In vel nerid rerit nisl. Vestibulum eget risus velit.",
      name: "Mildred W. Diaz",
      role: "Executive",
      gradientClass: "gradientOrangePink",
    },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.badge}>EDUCATION FOR EVERYONE</div>
        <h1 className={styles.title}>
          People like <span className={styles.titleGradient}>histudy</span>{" "}
          education.
          <br />
          No joking - here's the proof!
        </h1>
      </div>

      <div className={styles.slidersContainer}>
        <div className={styles.sliderWrapper}>
          <div className={styles.sliderTrackRight}>
            {[...testimonials1, ...testimonials1, ...testimonials1].map(
              (testimonial, index) => (
                <TestimonialCard key={`row1-${index}`} {...testimonial} />
              )
            )}
          </div>
        </div>

        <div className={styles.sliderWrapper}>
          <div className={styles.sliderTrackLeft}>
            {[...testimonials2, ...testimonials2, ...testimonials2].map(
              (testimonial, index) => (
                <TestimonialCard key={`row2-${index}`} {...testimonial} />
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentTestimonials;
