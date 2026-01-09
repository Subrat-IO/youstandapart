import { useState } from "react";
import axios from "axios";
import styles from "./AddCourse.module.css";
import { useNavigate } from "react-router-dom";

export default function AddCourse() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    price: "",
    oldPrice: "",
    skillLevel: "",
    language: "",
    description: "",
    duration: "",
    lectures: "",
    daysLeft: "",
    enrolled: "",
    image: "",

    overviewParagraph: "",
    whatYouWillLearn: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // format nested data for backend
    const payload = {
      title: form.title,
      price: Number(form.price),
      oldPrice: Number(form.oldPrice),
      skillLevel: form.skillLevel,
      language: form.language,
      description: form.description,
      duration: form.duration,
      lectures: Number(form.lectures),
      daysLeft: Number(form.daysLeft),
      enrolled: Number(form.enrolled),
      image: form.image,
      details: {
        overviewParagraph: form.overviewParagraph,
        whatYouWillLearn: form.whatYouWillLearn.split(",").map((i) => i.trim()), // convert string → array
        loremText: "",
        courseContent: [],
        instructor: {},
        reviewsSection: [],
      },
    };

    await axios.post("http://localhost:5000/courses", payload);
    navigate("/admin");
  };

  return (
    <div className={styles.container}>
      <h2>Add New Course</h2>

      <form onSubmit={handleSubmit} className={styles.form}>
        {/* PHASE 1: BASIC */}
        <h3 className={styles.section}>Basic Info</h3>
        <input
          type="text"
          name="title"
          placeholder="Course Title"
          required
          value={form.title}
          onChange={handleChange}
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          required
          value={form.price}
          onChange={handleChange}
        />
        <input
          type="number"
          name="oldPrice"
          placeholder="Old Price"
          value={form.oldPrice}
          onChange={handleChange}
        />
        <input
          type="text"
          name="skillLevel"
          placeholder="Skill Level (Basic, Intermediate...)"
          value={form.skillLevel}
          onChange={handleChange}
        />
        <input
          type="text"
          name="language"
          placeholder="Language"
          value={form.language}
          onChange={handleChange}
        />

        {/* PHASE 2: COURSE META */}
        <h3 className={styles.section}>Course Stats</h3>
        <input
          type="text"
          name="duration"
          placeholder="Duration (e.g. 5 Hrs 30 Min)"
          value={form.duration}
          onChange={handleChange}
        />
        <input
          type="number"
          name="lectures"
          placeholder="Lectures"
          value={form.lectures}
          onChange={handleChange}
        />
        <input
          type="number"
          name="enrolled"
          placeholder="Enrolled Students"
          value={form.enrolled}
          onChange={handleChange}
        />
        <input
          type="number"
          name="daysLeft"
          placeholder="Days Left"
          value={form.daysLeft}
          onChange={handleChange}
        />

        {/* PHASE 3: IMAGE */}
        <h3 className={styles.section}>Media</h3>
        <input
          type="text"
          name="image"
          placeholder="Image URL (Upload later)"
          value={form.image}
          onChange={handleChange}
        />

        {/* PHASE 4: DETAILS */}
        <h3 className={styles.section}>Course Details</h3>
        <textarea
          name="description"
          placeholder="Short Description"
          required
          value={form.description}
          onChange={handleChange}
        ></textarea>
        <textarea
          name="overviewParagraph"
          placeholder="Full Overview"
          value={form.overviewParagraph}
          onChange={handleChange}
        ></textarea>
        <textarea
          name="whatYouWillLearn"
          placeholder="What You'll Learn (comma separated)"
          value={form.whatYouWillLearn}
          onChange={handleChange}
        ></textarea>

        {/* SUBMIT */}
        <button type="submit">Add Course</button>
      </form>
    </div>
  );
}
