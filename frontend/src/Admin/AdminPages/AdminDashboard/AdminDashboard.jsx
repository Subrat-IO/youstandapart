import { useEffect, useState } from "react";
import axios from "axios";
import styles from "./AdminDashboard.module.css";
import { Link } from "react-router-dom";

export default function AdminDashBoard() {
  const [courses, setCourses] = useState([]);

  // Fetch courses on page load
  useEffect(() => {
    axios
      .get("http://localhost:5000/courses")
      .then((res) => setCourses(res.data))
      .catch((err) => console.log(err));
  }, []);

  const deleteCourse = async (id) => {
    if (!window.confirm("Delete this course?")) return;
    try {
      await axios.delete(`http://localhost:5000/courses/${id}`);
      setCourses(courses.filter((c) => c._id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Course Management</h2>

      <div className={styles.topBar}>
        <Link className={styles.addBtn} to="/admin/add">
          + Add Course
        </Link>
      </div>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>Title</th>
            <th>Price</th>
            <th className={styles.actions}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((c) => (
            <tr key={c._id}>
              <td>{c.title}</td>
              <td>₹{c.price}</td>
              <td>
                <Link to={`/admin/edit/${c._id}`} className={styles.editBtn}>
                  Edit
                </Link>
                <button
                  onClick={() => deleteCourse(c._id)}
                  className={styles.deleteBtn}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
