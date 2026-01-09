import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./App.css";
import Home from "./Pages/Home";
import Navbar from "./Components/Navbar/Navbar";
import Footer from "./Components/Footer/Footer";
import CourseDetail from "./Pages/CourseDetail";

import AdminDashboard from "../src/Admin/AdminPages/AdminDashboard/AdminDashboard"
import AddCourse from "../src/Admin/AdminPages/AddCourseAdmin/AddCourse";
import AdminLayout from "./Admin/AdminLayout/AdminLayout";

function App() {
  return (
    <BrowserRouter>
      {/* PUBLIC ROUTES */}
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <Home />
              <Footer />
            </>
          }
        />

        <Route
          path="/course/:id"
          element={
            <>
              <Navbar />
              <CourseDetail />
              <Footer />
            </>
          }
        />

        {/* ADMIN ROUTES (NO NAVBAR/FOOTER) */}
        <Route path="/admin" element={<AdminLayout />}>
          {/* <Route path="dashboard" element={<AdminDashboard />} /> */}
          <Route path="courses" element={<AdminDashboard />} />
          <Route path="add" element={<AddCourse />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
