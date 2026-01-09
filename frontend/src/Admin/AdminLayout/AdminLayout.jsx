import { Outlet, Link } from "react-router-dom";
import styles from "./AdminLayout.module.css";
import { useState } from "react";
import Logo from "../../assets/Logos/Logo.png";

export default function AdminLayout() {
  const [open, setOpen] = useState(true);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const toggleDropdown = (menu) => {
    setActiveDropdown(activeDropdown === menu ? null : menu);
  };

  const menuItems = [
    {
      name: "Dashboard",
      icon: "📊",
      path: "/admin",
      dropdown: false,
    },
    {
      name: "Courses",
      icon: "🎓",
      path: "#",
      dropdown: true,
      subItems: [
        { name: "All Courses", path: "/admin/courses" },
        { name: "Add Course", path: "/admin/add" },
        { name: "Categories", path: "/admin/courses/categories" },
        { name: "Course Reviews", path: "/admin/courses/reviews" },
      ],
    },
    {
      name: "Students Management",
      icon: "👥",
      path: "#",
      dropdown: true,
      subItems: [
        { name: "All Students", path: "/admin/students" },
        { name: "Add Student", path: "/admin/students/add" },
        { name: "Student Groups", path: "/admin/students/groups" },
        { name: "Student Progress", path: "/admin/students/progress" },
      ],
    },
    {
      name: "Enrollments",
      icon: "📝",
      path: "#",
      dropdown: true,
      subItems: [
        { name: "All Enrollments", path: "/admin/enrollments" },
        { name: "Pending Enrollments", path: "/admin/enrollments/pending" },
        { name: "Enrollment History", path: "/admin/enrollments/history" },
      ],
    },
    {
      name: "Instructors",
      icon: "👨‍🏫",
      path: "#",
      dropdown: true,
      subItems: [
        { name: "All Instructors", path: "/admin/instructors" },
        { name: "Add Instructor", path: "/admin/instructors/add" },
        { name: "Instructor Payouts", path: "/admin/instructors/payouts" },
      ],
    },
    {
      name: "Support",
      icon: "💬",
      path: "#",
      dropdown: true,
      subItems: [
        { name: "All Tickets", path: "/admin/support" },
        { name: "Open Tickets", path: "/admin/support/open" },
        { name: "Resolved Tickets", path: "/admin/support/resolved" },
      ],
    },
    {
      name: "Staffs",
      icon: "👤",
      path: "#",
      dropdown: true,
      subItems: [
        { name: "All Staffs", path: "/admin/staffs" },
        { name: "Add Staff", path: "/admin/staffs/add" },
        { name: "Roles & Permissions", path: "/admin/staffs/roles" },
      ],
    },
    {
      name: "Live Classes",
      icon: "🎥",
      path: "#",
      dropdown: true,
      subItems: [
        { name: "All Classes", path: "/admin/live-classes" },
        { name: "Schedule Class", path: "/admin/live-classes/schedule" },
        { name: "Class History", path: "/admin/live-classes/history" },
      ],
    },
    {
      name: "Assignment",
      icon: "📋",
      path: "#",
      dropdown: true,
      subItems: [
        { name: "All Assignments", path: "/admin/assignments" },
        { name: "Create Assignment", path: "/admin/assignments/create" },
        { name: "Submissions", path: "/admin/assignments/submissions" },
      ],
    },
    {
      name: "Quizzes",
      icon: "❓",
      path: "#",
      dropdown: true,
      subItems: [
        { name: "All Quizzes", path: "/admin/quizzes" },
        { name: "Create Quiz", path: "/admin/quizzes/create" },
        { name: "Quiz Results", path: "/admin/quizzes/results" },
      ],
    },
    {
      name: "Certificate",
      icon: "🏆",
      path: "#",
      dropdown: true,
      subItems: [
        { name: "All Certificates", path: "/admin/certificates" },
        {
          name: "Certificate Templates",
          path: "/admin/certificates/templates",
        },
        { name: "Issue Certificate", path: "/admin/certificates/issue" },
      ],
    },
    {
      name: "Analytics",
      icon: "📈",
      path: "#",
      dropdown: true,
      subItems: [
        { name: "Overview", path: "/admin/analytics" },
        { name: "Revenue Report", path: "/admin/analytics/revenue" },
        { name: "User Activity", path: "/admin/analytics/activity" },
      ],
    },
  ];

  return (
    <div className={styles.adminLayout}>
      {/* Sidebar */}
      <aside
        className={`${styles.sidebar} ${open ? styles.open : styles.closed}`}
      >
        <div className={styles.logoContainer}>
          <img src={Logo} alt="NeuroAlchemy" className={styles.logo} />
        </div>

        <nav className={styles.navigation}>
          {menuItems.map((item, index) => (
            <div key={index} className={styles.menuItem}>
              {item.dropdown ? (
                <>
                  <div
                    className={`${styles.menuLink} ${
                      activeDropdown === item.name ? styles.active : ""
                    }`}
                    onClick={() => toggleDropdown(item.name)}
                  >
                    <span className={styles.icon}>{item.icon}</span>
                    {open && (
                      <>
                        <span className={styles.menuText}>{item.name}</span>
                        <span
                          className={`${styles.arrow} ${
                            activeDropdown === item.name ? styles.rotated : ""
                          }`}
                        >
                          ›
                        </span>
                      </>
                    )}
                  </div>
                  {open && activeDropdown === item.name && (
                    <div className={styles.dropdown}>
                      {item.subItems.map((subItem, subIndex) => (
                        <Link
                          key={subIndex}
                          to={subItem.path}
                          className={styles.dropdownLink}
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link to={item.path} className={styles.menuLink}>
                  <span className={styles.icon}>{item.icon}</span>
                  {open && <span className={styles.menuText}>{item.name}</span>}
                </Link>
              )}
            </div>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <div className={styles.mainContent}>
        {/* Topbar */}
        <header className={styles.topbar}>
          <button className={styles.toggleBtn} onClick={() => setOpen(!open)}>
            ☰
          </button>

          <div className={styles.topbarRight}>
            <div className={styles.profileContainer}>
              <div
                className={styles.profileTrigger}
                onClick={() => setShowProfileMenu(!showProfileMenu)}
              >
                <div className={styles.avatar}>👨‍💼</div>
                <div className={styles.userInfo}>
                  <span className={styles.userName}>Admin</span>
                  <span className={styles.userRole}>Super Admin</span>
                </div>
                <span className={styles.profileArrow}>▼</span>
              </div>

              {showProfileMenu && (
                <div className={styles.profileMenu}>
                  <Link to="/admin/profile" className={styles.profileMenuItem}>
                    <span className={styles.profileMenuIcon}>👤</span>
                    Profile
                  </Link>
                  <Link to="/admin/settings" className={styles.profileMenuItem}>
                    <span className={styles.profileMenuIcon}>⚙️</span>
                    Settings
                  </Link>
                  <div className={styles.divider}></div>
                  <button className={styles.profileMenuItem}>
                    <span className={styles.profileMenuIcon}>🚪</span>
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className={styles.pageContent}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
