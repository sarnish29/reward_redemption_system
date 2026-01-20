import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Login from "./Login";

/* ===== Student Imports ===== */
import Home from "./student/components/StudentHome";
import StudentNavBar from "./student/components/StudentNavBar";
import StudentSideBar from "./student/components/StudentSideBar";
import Redemption from "./student/components/StudentRedemption";
import Verify1 from "./student/components/StudentVerification";
import Queries from "./student/components/StudentQueries";

/* ===== Admin Imports ===== */
import Home1 from "./admin/components/AdminHome";
import Ratio from "./admin/components/AdminRatio";
import Proceed from "./admin/components/AdminProceed";
import AdminNavBar from "./admin/components/AdminNavBar";
import AdminSideBar from "./admin/components/AdminSideBar";
import AdminQueriesPage from "./admin/components/AdminQueriesPage";
import AdminReason from "./admin/components/AdminReason";

/* ===== Layout Wrapper Component ===== */
const Layout = ({ NavBar, SideBar, Content, theme, toggleTheme, setAuth }) => {
  return (
    <>
      <NavBar theme={theme} toggleTheme={toggleTheme} setAuth={setAuth} />
      <SideBar />
      <Content />
    </>
  );
};

const App = () => {
  const [auth, setAuth] = useState({ isAuthenticated: false, role: "" });
  const [theme, setTheme] = useState("light");

  // Load saved theme on first render
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.body.setAttribute("data-theme", savedTheme);
  }, []);

  // Toggle theme and save in localStorage
  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.body.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  };

  // Auth guard for students
  const StudentRoute = ({ content: ContentComponent }) =>
    auth.isAuthenticated && auth.role === "student" ? (
      <Layout
        NavBar={StudentNavBar}
        SideBar={StudentSideBar}
        Content={ContentComponent}
        theme={theme}
        toggleTheme={toggleTheme}
        setAuth={setAuth}
      />
    ) : (
      <Navigate to="/" />
    );

  // Auth guard for admins
  const AdminRoute = ({ content: ContentComponent }) =>
    auth.isAuthenticated && auth.role === "admin" ? (
      <Layout
        NavBar={AdminNavBar}
        SideBar={AdminSideBar}
        Content={ContentComponent}
        theme={theme}
        toggleTheme={toggleTheme}
        setAuth={setAuth}
      />
    ) : (
      <Navigate to="/" />
    );

  return (
    <Router>
      <Routes>
        {/* ===== Public Route ===== */}
        <Route path="/" element={<Login setAuth={setAuth} />} />

        {/* ===== Student Routes ===== */}
        <Route path="/home" element={<StudentRoute content={Home} />} />
        <Route path="/redemption-details" element={<StudentRoute content={Redemption} />} />
        <Route path="/verified-page" element={<StudentRoute content={Verify1} />} />
        <Route path="/queries-page" element={<StudentRoute content={Queries} />} />

        {/* ===== Admin Routes ===== */}
        <Route path="/home1" element={<AdminRoute content={Home1} />} />
        <Route path="/ratio-page" element={<AdminRoute content={Ratio} />} />
        <Route path="/proceed-page" element={<AdminRoute content={Proceed} />} />
        <Route path="/queries-page1" element={<AdminRoute content={AdminQueriesPage} />} />
        <Route path="/reason" element={<AdminRoute content={AdminReason} />} />
      </Routes>
    </Router>
  );
};

export default App;
