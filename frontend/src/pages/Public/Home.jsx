import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Home = () => {
  const { user } = useAuth();

  const getDashboardPath = () => {
    if (!user) return '/login';
    switch (user.role) {
      case 'admin':
        return '/admin/dashboard';
      case 'trainer':
        return '/trainer/dashboard';
      case 'student':
        return '/student/dashboard';
      default:
        return '/';
    }
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="bg-dark text-white py-5" style={{ background: 'linear-gradient(135deg, #0f2b5c 0%, #1e293b 100%)' }}>
        <div className="container py-5">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <h1 className="display-4 fw-bold mb-3">
                Smart Student Learning &amp; Placement Management System
              </h1>
              <p className="lead mb-4 text-white-50">
                A unified, professional-grade platform bridging learning and career placement. Enroll in top courses, submit your assignments, track performance grades, and apply directly to matching career opportunities.
              </p>
              <div className="d-flex gap-3">
                <Link className="btn btn-primary btn-lg btn-brand-primary px-4 py-2" to="/courses">
                  Browse Courses
                </Link>
                {user ? (
                  <Link className="btn btn-outline-light btn-lg px-4 py-2" to={getDashboardPath()}>
                    Go to Dashboard
                  </Link>
                ) : (
                  <Link className="btn btn-outline-light btn-lg px-4 py-2" to="/register">
                    Join as Student
                  </Link>
                )}
              </div>
            </div>
            <div className="col-lg-6 text-center">
              <div className="p-4 bg-white bg-opacity-10 rounded-3 border border-light border-opacity-10 backdrop-blur" style={{ backdropFilter: 'blur(10px)' }}>
                <i className="bi bi-laptop display-1 text-info mb-3"></i>
                <h3 className="h4 text-white">Centralized Academic &amp; Jobs Hub</h3>
                <p className="text-white-50 small mb-0">
                  Connecting students with structured trainer-guided curriculums, assessment grades, and direct recruiter channels.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Role Segments Section */}
      <section className="py-5 container">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Designed for All Academic Stakeholders</h2>
          <p className="text-muted">Explore tailored tools configured for Students, Trainers, and Placement Administrators.</p>
        </div>
        <div className="row g-4">
          {/* Student Card */}
          <div className="col-md-4">
            <div className="custom-card text-center h-100 p-4 border border-light">
              <div className="stat-icon bg-primary bg-opacity-10 text-primary mx-auto mb-3">
                <i className="bi bi-journal-check"></i>
              </div>
              <h4 className="fw-bold">Students</h4>
              <p className="text-muted small">
                Enroll in trainer courses, access PDF and video materials, submit project assignments, track grading marks, upload resumes, and apply to job opportunities.
              </p>
            </div>
          </div>

          {/* Trainer Card */}
          <div className="col-md-4">
            <div className="custom-card text-center h-100 p-4 border border-light">
              <div className="stat-icon bg-success bg-opacity-10 text-success mx-auto mb-3">
                <i className="bi bi-person-workspace"></i>
              </div>
              <h4 className="fw-bold">Trainers</h4>
              <p className="text-muted small">
                Build course structures, publish notes, upload instructional videos, release project assignments, grade student submissions, and write feedback.
              </p>
            </div>
          </div>

          {/* Admin Card */}
          <div className="col-md-4">
            <div className="custom-card text-center h-100 p-4 border border-light">
              <div className="stat-icon bg-info bg-opacity-10 text-info mx-auto mb-3">
                <i className="bi bi-shield-check"></i>
              </div>
              <h4 className="fw-bold">Administrators</h4>
              <p className="text-muted small">
                Monitor platform analytics, register and manage users, review courses catalog, publish career opportunities, screen applications, and pull reports.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Showcase Section */}
      <section className="bg-light py-5 border-top border-bottom">
        <div className="container">
          <div className="row text-center g-4">
            <div className="col-6 col-md-3">
              <h3 className="display-5 fw-bold text-primary mb-1">100%</h3>
              <p className="text-muted small uppercase">MERN Architecture</p>
            </div>
            <div className="col-6 col-md-3">
              <h3 className="display-5 fw-bold text-primary mb-1">Multi-Role</h3>
              <p className="text-muted small uppercase">Access Privilege (RBAC)</p>
            </div>
            <div className="col-6 col-md-3">
              <h3 className="display-5 fw-bold text-primary mb-1">Secure</h3>
              <p className="text-muted small uppercase">JWT &amp; Password Hashing</p>
            </div>
            <div className="col-6 col-md-3">
              <h3 className="display-5 fw-bold text-primary mb-1">Modern</h3>
              <p className="text-muted small uppercase">Responsive Classic UI</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-5 text-center container">
        <div className="py-4">
          <h2 className="fw-bold mb-3">Ready to Start Learning?</h2>
          <p className="text-muted mb-4">Register your account or explore our directory of open modules.</p>
          <div className="d-flex justify-content-center gap-3">
            <Link className="btn btn-outline-dark px-4 py-2" to="/courses">Explore Catalog</Link>
            <Link className="btn btn-brand-primary px-4 py-2" to="/register">Create Account</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
