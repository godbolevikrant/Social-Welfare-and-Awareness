
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-dark text-light  pt-5">
      <div className="container-fluid px-4 px-lg-5">

        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4 pb-4">

          {/* Column 1: Brand */}
          <div className="col">
            <Link to="/" className="text-decoration-none text-white">
              <h2 className="fw-bold mb-3">
                Jan Chetna<span className="text-success">.</span>
              </h2>
            </Link>

            <p className="text-secondary lh-lg">
              The people's voice for cleaner, safer and greener
              neighbourhoods. Together, we can make every street
              a better place to live.
            </p>

            <div className="d-flex gap-3 mt-3">
              <a href="#" className="text-white text-decoration-none">Facebook</a>
              <a href="#" className="text-white text-decoration-none">Instagram</a>
              <a href="#" className="text-white text-decoration-none">X</a>
            </div>
          </div>

          {/* Column 2: Explore */}
          <div className="col">
            <h5 className="fw-bold mb-4">Explore</h5>

            <div className="d-flex flex-column gap-3">
              <Link to="/issues" className="text-secondary text-decoration-none">Issues</Link>
              <Link to="/awareness" className="text-secondary text-decoration-none">Awareness</Link>
              <Link to="/events" className="text-secondary text-decoration-none">Events</Link>
              <Link to="/about" className="text-secondary text-decoration-none">About Us</Link>
            </div>
          </div>

          {/* Column 3: Get Involved */}
          <div className="col">
            <h5 className="fw-bold mb-4">Get Involved</h5>

            <div className="d-flex flex-column gap-3">
              <Link to="/report" className="text-secondary text-decoration-none">Report an Issue</Link>
              <Link to="/volunteers" className="text-secondary text-decoration-none">Volunteer</Link>
              <Link to="/contact" className="text-secondary text-decoration-none">Contact Us</Link>
            </div>
          </div>

          {/* Column 4: CTA */}
          <div className="col">
            <h5 className="fw-bold mb-4">Make a Difference</h5>

            <p className="text-secondary lh-lg">
              Small actions create big changes. Join your community
              and help build a cleaner, safer neighbourhood.
            </p>

            <Link to="/report" className="btn btn-success px-4 py-2 mt-2">
              Report an Issue →
            </Link>
          </div>

        </div>

        <hr className="border-secondary opacity-50" />

        {/* Copyright */}
        <div className="row align-items-center py-3">
          <div className="col-md-6 text-center text-md-start">
            <p className="text-secondary small mb-0">
              © {new Date().getFullYear()} Jan Chetna. All rights reserved.
            </p>
          </div>

          <div className="col-md-6 text-center text-md-end mt-2 mt-md-0">
            <p className="text-secondary small mb-0">
              Made by <span className="text-danger"></span> Vikrant Godbole.
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
}
