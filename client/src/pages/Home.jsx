
import { Link } from 'react-router-dom';
import useData from '../lib/useData.js';
import { CATEGORIES, CATEGORY_ICONS } from '../lib/constants.js';
import Async from '../components/Async.jsx';
import IssueCard from '../components/IssueCard.jsx';

const steps = [
  ['Report', 'Describe the problem and where it is.', 'bi-megaphone'],
  ['Support', 'Neighbours back the report and add details.', 'bi-people'],
  ['Resolve', 'Admins track progress until it is fixed.', 'bi-check-circle']
];

export default function Home() {
  const stats = useData('/stats');
  const latest = useData('/issues');

  return (
    <>
      {/* Hero Section */}
      <section className="py-5 py-lg-6 bg-success-subtle">
        <div className="container py-lg-5">
          <div className="row align-items-center g-5">
            <div className="col-lg-7">

              <span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill px-3 py-2 mb-4">
                Community · Awareness · Action
              </span>

              <h1 className="display-2 fw-bold text-dark lh-sm mb-4">
                Your street.
                <br />
                <span className="text-success">Your voice.</span>
              </h1>

              <p className="fs-5 text-secondary lh-lg mb-4">
                Report sanitation, drainage, road, lighting and greenery
                problems, rally your neighbours and watch them get fixed.
              </p>

              <div className="d-flex flex-wrap gap-3">
                <Link to="/report" className="btn btn-success btn-lg px-4">
                  Report an issue <i className="bi bi-arrow-right ms-2"></i>
                </Link>

                <Link to="/volunteers" className="btn btn-outline-success btn-lg px-4">
                  Become a volunteer
                </Link>
              </div>

              <div className="d-flex flex-wrap gap-4 mt-5">
                <div>
                  <h5 className="fw-bold mb-1">Your Community</h5>
                  <small className="text-secondary">Your voice matters</small>
                </div>
                <div>
                  <h5 className="fw-bold mb-1">Real Action</h5>
                  <small className="text-secondary">Visible improvements</small>
                </div>
              </div>

            </div>

            <div className="col-lg-5">
              <div className="bg-white rounded-4 shadow p-4 p-lg-5">
                <div className="text-center mb-4">
                  <div className="display-3 text-success mb-3">
                    <i className="bi bi-buildings"></i>
                  </div>
                  <h3 className="fw-bold">Together for a Better Neighbourhood</h3>
                  <p className="text-secondary mb-0">
                    Every small action creates a cleaner, safer and greener community.
                  </p>
                </div>

                <div className="d-flex align-items-center gap-3 bg-success-subtle rounded-3 p-3 mb-3">
                  <i className="bi bi-recycle fs-3 text-success"></i>
                  <div>
                    <h6 className="fw-bold mb-1">Cleaner Streets</h6>
                    <small className="text-secondary">Build a cleaner environment.</small>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-3 bg-success-subtle rounded-3 p-3 mb-3">
                  <i className="bi bi-people fs-3 text-success"></i>
                  <div>
                    <h6 className="fw-bold mb-1">Stronger Communities</h6>
                    <small className="text-secondary">Bring neighbours together.</small>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-3 bg-success-subtle rounded-3 p-3">
                  <i className="bi bi-lightbulb fs-3 text-success"></i>
                  <div>
                    <h6 className="fw-bold mb-1">Better Solutions</h6>
                    <small className="text-secondary">Turn problems into action.</small>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="container py-5">
        <Async state={stats}>
          {(s) => (
            <div className="row g-4">
              {[
                [s.total, 'Issues Reported', 'bi-clipboard-data'],
                [s.resolved, 'Issues Resolved', 'bi-check-circle'],
                [s.events, 'Volunteer Events', 'bi-calendar-event']
              ].map(([n, label, icon]) => (
                <div className="col-md-4" key={label}>
                  <div className="card border-0 shadow-sm rounded-4 h-100">
                    <div className="card-body p-4 d-flex align-items-center gap-3">
                      <div className="bg-success-subtle rounded-3 p-3">
                        <i className={`bi ${icon} fs-2 text-success`}></i>
                      </div>
                      <div>
                        <h2 className="fw-bold mb-1">{n}</h2>
                        <p className="text-secondary mb-0">{label}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Async>
      </section>

      {/* How it Works */}
      <section className="container py-5">
        <div className="text-center mb-5">
          <span className="text-success fw-bold text-uppercase small">
            Simple Process
          </span>
          <h2 className="display-6 fw-bold mt-2">How It Works</h2>
          <p className="text-secondary">
            Three simple steps to make your neighbourhood better.
          </p>
        </div>

        <div className="row g-4">
          {steps.map(([title, description, icon], i) => (
            <div className="col-md-4" key={title}>
              <div className="card border-0 shadow-sm rounded-4 h-100 text-center">
                <div className="card-body p-4 p-lg-5">
                  <div className="bg-success-subtle rounded-circle d-inline-flex align-items-center justify-content-center mb-4"
                    style={{ width: 75, height: 75 }}>
                    <i className={`bi ${icon} fs-2 text-success`}></i>
                  </div>

                  <span className="badge bg-success rounded-pill mb-3">
                    STEP {i + 1}
                  </span>

                  <h4 className="fw-bold">{title}</h4>
                  <p className="text-secondary mb-0">{description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="bg-light py-5">
        <div className="container">
          <div className="text-center mb-5">
            <span className="text-success fw-bold text-uppercase small">
              Our Focus Areas
            </span>
            <h2 className="display-6 fw-bold mt-2">What We Cover</h2>
            <p className="text-secondary">
              Find an issue in your neighbourhood and help make a difference.
            </p>
          </div>

          <div className="row g-3">
            {CATEGORIES.map((category) => (
              <div className="col-6 col-md-4 col-lg-3" key={category}>
                <Link
                  to="/issues"
                  className="card border-0 shadow-sm rounded-4 text-decoration-none text-dark h-100"
                >
                  <div className="card-body text-center p-4">
                    <div className="fs-1 text-success mb-2">
                      {CATEGORY_ICONS[category]}
                    </div>
                    <h6 className="fw-bold mb-0">{category}</h6>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Reports */}
      <section className="container py-5">
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
          <div>
            <span className="text-success fw-bold text-uppercase small">
              Community Updates
            </span>
            <h2 className="fw-bold mt-2 mb-0">Latest Reports</h2>
          </div>

          <Link to="/issues" className="btn btn-outline-success">
            View All Reports <i className="bi bi-arrow-right ms-1"></i>
          </Link>
        </div>

        <Async state={latest} empty="No reports yet. Be the first.">
          {(list) => (
            <div className="row g-4">
              {list.slice(0, 3).map((issue) => (
                <div className="col-md-6 col-lg-4" key={issue._id}>
                  <IssueCard issue={issue} />
                </div>
              ))}
            </div>
          )}
        </Async>
      </section>

      {/* Call to Action */}
      <section className="container py-5">
        <div className="bg-success text-white rounded-4 p-4 p-md-5 text-center">
          <i className="bi bi-megaphone display-3 mb-3 d-block"></i>

          <h2 className="display-6 fw-bold mb-3">
            Change Starts With One Report.
          </h2>

          <p className="fs-5 mb-4">
            Don't wait for someone else to fix it. Be the change your
            neighbourhood needs.
          </p>

          <Link to="/report" className="btn btn-light btn-lg text-success fw-bold px-4">
            Report an Issue <i className="bi bi-arrow-right ms-2"></i>
          </Link>
        </div>
      </section>
    </>
  );
}
