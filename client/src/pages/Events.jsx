
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api.js';
import useData from '../lib/useData.js';
import { useAuth } from '../context/AuthContext.jsx';
import PageHeader from '../components/PageHeader.jsx';
import Async from '../components/Async.jsx';

export default function Events() {
  const { user } = useAuth();
  const state = useData('/events');
  const [msg, setMsg] = useState('');

  const join = (id) => {
    setMsg('');

    api(`/events/${id}/join`, 'POST')
      .then(() => state.reload())
      .catch((e) => setMsg(e.message));
  };

  return (
    <>
      {/* Page Header */}
      <PageHeader
        title="Volunteer Events"
        intro="Join clean-up drives, plantations and awareness walks. Together, let's make our neighbourhood better."
      />

      <section className="container py-5">

        {/* Section Heading */}
        <div className="text-center mb-5">
          <span className="badge bg-success-subtle text-success rounded-pill px-3 py-2 mb-3">
            <i className="bi bi-people me-2"></i>
            Community Activities
          </span>

          <h2 className="fw-bold display-6">
            Make an Impact Together
          </h2>

          <p className="text-secondary mx-auto" style={{ maxWidth: '650px' }}>
            Discover upcoming activities, connect with volunteers
            and contribute to positive changes in your community.
          </p>
        </div>

        {/* Error Message */}
        {msg && (
          <div className="alert alert-danger alert-dismissible fade show rounded-3" role="alert">
            <i className="bi bi-exclamation-circle me-2"></i>
            {msg}
            <button
              type="button"
              className="btn-close"
              onClick={() => setMsg('')}
              aria-label="Close"
            ></button>
          </div>
        )}

        {/* Events List */}
        <Async state={state} empty="No volunteer events scheduled yet. Check back soon!">
          {(list) => (
            list.length === 0 ? null : (
              <div className="row g-4">

                {list.map((ev) => {
                  const d = new Date(ev.date);

                  return (
                    <div className="col-lg-6 col-xl-4" key={ev._id}>
                      <div className="card border-0 shadow-sm rounded-4 h-100">

                        <div className="card-body p-4">

                          {/* Event Date */}
                          <div className="d-flex align-items-center justify-content-between mb-4">
                            <div className="bg-success-subtle text-success rounded-3 text-center p-3">
                              <h2 className="fw-bold mb-0">
                                {d.getDate()}
                              </h2>
                              <span className="small fw-semibold text-uppercase">
                                {d.toLocaleString('en-IN', { month: 'short' })}
                              </span>
                            </div>

                            <span className="badge bg-success-subtle text-success rounded-pill px-3 py-2">
                              <i className="bi bi-calendar-check me-1"></i>
                              Community Event
                            </span>
                          </div>

                          {/* Event Details */}
                          <h4 className="fw-bold mb-3">
                            {ev.title}
                          </h4>

                          <div className="d-flex align-items-center gap-2 text-secondary mb-3">
                            <i className="bi bi-geo-alt-fill text-success"></i>
                            <span>{ev.place}</span>
                          </div>

                          <div className="d-flex align-items-start gap-2 mb-4">
                            <i className="bi bi-info-circle-fill text-success mt-1"></i>
                            <p className="text-secondary lh-lg mb-0">
                              {ev.details}
                            </p>
                          </div>

                          <hr className="opacity-25" />

                          {/* Volunteers and Action */}
                          <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">

                            <div className="text-secondary">
                              <i className="bi bi-people-fill text-success me-2"></i>
                              <strong className="text-dark">
                                {ev.volunteersCount}
                              </strong>
                              <small className="ms-1">Volunteers</small>
                            </div>

                            {user ? (
                              <button
                                type="button"
                                className="btn btn-success px-3"
                                onClick={() => join(ev._id)}
                              >
                                Join Event
                                <i className="bi bi-arrow-right ms-2"></i>
                              </button>
                            ) : (
                              <Link
                                to="/login"
                                className="btn btn-outline-success px-3"
                              >
                                Log in to Join
                              </Link>
                            )}

                          </div>

                        </div>
                      </div>
                    </div>
                  );
                })}

              </div>
            )
          )}
        </Async>

        {/* Bottom CTA */}
        <div className="bg-success-subtle rounded-4 p-4 p-md-5 text-center mt-5">
          <i className="bi bi-heart-fill text-success display-4"></i>

          <h3 className="fw-bold mt-3">
            Be Part of the Change
          </h3>

          <p className="text-secondary mb-4">
            Every volunteer makes a difference. Join hands with your
            neighbours and build a better community.
          </p>

          <Link to="/volunteers" className="btn btn-success px-4">
            Become a Volunteer
            <i className="bi bi-arrow-right ms-2"></i>
          </Link>
        </div>

      </section>
    </>
  );
}
