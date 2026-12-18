
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Header() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const links = [
    ['/home', 'Home'],
    ['/issues', 'Issues'],
    ['/awareness', 'Awareness'],
    ['/events', 'Events'],
    ['/volunteers', 'Volunteers'],
    ['/about', 'About'],
    ['/contact', 'Contact'],
    ...(user ? [['/my-reports', 'My Reports']] : []),
    ...(user?.role === 'admin' ? [['/admin', 'Admin']] : [])
  ];

  const closeMenu = () => {
    setOpen(false);
    setProfileOpen(false);
  };

  const logoutUser = () => {
    closeMenu();
    logout();
  };

  const initial = user?.name?.charAt(0)?.toUpperCase() || 'U';

  return (
    <header className="bg-white shadow-sm sticky-top">
      <nav className="navbar navbar-expand-lg navbar-light py-3">
        <div className="container-fluid px-4 px-lg-5">

          {/* Brand */}
          <Link
            to="/"
            className="navbar-brand fw-bold fs-3 text-dark"
            onClick={closeMenu}
          >
            Jan Chetna<span className="text-success">.</span>
          </Link>

          {/* Mobile Toggle */}
          <button
            className="navbar-toggler border-0 shadow-none"
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Navigation */}
          <div className={`collapse navbar-collapse ${open ? 'show' : ''}`}>
            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">

              {links.map(([to, label]) => (
                <li className="nav-item" key={to}>
                  <NavLink
                    to={to}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `nav-link fw-medium px-3 ${
                        isActive ? 'active text-success fw-bold' : 'text-dark'
                      }`
                    }
                  >
                    {label}
                  </NavLink>
                </li>
              ))}

              {/* Report Button */}
              <li className="nav-item ms-lg-2 mt-3 mt-lg-0">
                <Link
                  to="/report"
                  className="btn btn-success px-4"
                  onClick={closeMenu}
                >
                  <i className="bi bi-plus-circle me-1"></i>
                  Report Issue
                </Link>
              </li>

              {/* User Profile */}
              <li className="nav-item ms-lg-2 mt-3 mt-lg-0">
                {user ? (
                  <div className="position-relative">

                    <button
                      type="button"
                      className="btn btn-light border rounded-3 d-flex align-items-center gap-2 w-100"
                      onClick={() => setProfileOpen(!profileOpen)}
                      aria-expanded={profileOpen}
                    >
                      <span
                        className="bg-success text-white rounded-circle d-flex align-items-center justify-content-center fw-bold"
                        style={{ width: '36px', height: '36px' }}
                      >
                        {initial}
                      </span>

                      <span className="text-start">
                        <span className="d-block fw-semibold small">
                          {user.name}
                        </span>
                        <span className="d-block text-secondary small">
                          {user.role === 'admin' ? 'Administrator' : 'Member'}
                        </span>
                      </span>

                      <i className="bi bi-chevron-down ms-1 small"></i>
                    </button>

                    {/* Profile Dropdown */}
                    {profileOpen && (
                      <div
                        className="position-absolute end-0 mt-2 bg-white border rounded-4 shadow p-3"
                        style={{ width: '260px', zIndex: 1050 }}
                      >
                        <div className="text-center pb-3 border-bottom">
                          <div
                            className="bg-success text-white rounded-circle d-flex align-items-center justify-content-center fw-bold fs-3 mx-auto mb-2"
                            style={{ width: '60px', height: '60px' }}
                          >
                            {initial}
                          </div>

                          <h6 className="fw-bold mb-1">
                            {user.name}
                          </h6>

                          <p className="text-secondary small mb-2 text-break">
                            {user.email}
                          </p>

                          <span className="badge bg-success-subtle text-success rounded-pill px-3 py-2">
                            {user.role === 'admin' ? 'Administrator' : 'Member'}
                          </span>
                        </div>

                        <button
                          type="button"
                          className="btn btn-outline-danger w-100 mt-3 rounded-3"
                          onClick={logoutUser}
                        >
                          <i className="bi bi-box-arrow-right me-2"></i>
                          Log out
                        </button>
                      </div>
                    )}

                  </div>
                ) : (
                  <Link
                    to="/login"
                    className="btn btn-outline-success px-3"
                    onClick={closeMenu}
                  >
                    <i className="bi bi-person me-1"></i>
                    Log in
                  </Link>
                )}
              </li>

            </ul>
          </div>

        </div>
      </nav>
    </header>
  );
}
