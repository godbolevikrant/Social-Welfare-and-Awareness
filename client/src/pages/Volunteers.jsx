
import { Link } from 'react-router-dom';
import { api } from '../lib/api.js';
import useData from '../lib/useData.js';
import { useAuth } from '../context/AuthContext.jsx';
import PageHeader from '../components/PageHeader.jsx';
import Async from '../components/Async.jsx';
import { Form, Field } from '../components/Form.jsx';

export default function Volunteers() {
  const { user } = useAuth();
  const state = useData('/volunteers');

  return (
    <>
      {/* Page Header */}
      <PageHeader
        title="Our Volunteers"
        intro="Meet the people who give their time, skills and energy to build better neighbourhoods."
      />

      <section className="container py-5">

        {/* Intro */}
        <div className="text-center mb-5">
          <span className="badge bg-success-subtle text-success rounded-pill px-3 py-2 mb-3">
            <i className="bi bi-people-fill me-2"></i>
            Community Heroes
          </span>

          <h2 className="display-6 fw-bold">
            Together We Make a Difference
          </h2>

          <p className="text-secondary mx-auto" style={{ maxWidth: '650px' }}>
            Our volunteers are the heart of Jan Awaaz. Their dedication
            helps create cleaner, safer and greener communities.
          </p>
        </div>

        <div className="row g-4">

          {/* Volunteer Directory */}
          <div className="col-lg-8">

            <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
              <div>
                <h3 className="fw-bold mb-1">Our Community Volunteers</h3>
                <p className="text-secondary mb-0">
                  Meet the people making a positive impact.
                </p>
              </div>

              <span className="badge bg-success-subtle text-success rounded-pill px-3 py-2">
                <i className="bi bi-heart-fill me-1"></i>
                Our Community
              </span>
            </div>

            <Async state={state} empty="No volunteers registered yet. Be the first to join!">
              {(list) => (
                list.length === 0 ? null : (
                  <div className="row g-3">

                    {list.map((v) => (
                      <div className="col-md-6" key={v._id}>
                        <div className="card border-0 shadow-sm rounded-4 h-100">
                          <div className="card-body p-4">

                            <div className="d-flex align-items-center gap-3 mb-3">

                              <div
                                className="rounded-circle bg-success-subtle text-success d-flex align-items-center justify-content-center fw-bold fs-4 flex-shrink-0"
                                style={{ width: 55, height: 55 }}
                              >
                                {v.name?.[0]?.toUpperCase() || '?'}
                              </div>

                              <div>
                                <h5 className="fw-bold mb-1">
                                  {v.name}
                                </h5>

                                <small className="text-secondary">
                                  <i className="bi bi-geo-alt-fill text-success me-1"></i>
                                  {v.area}
                                </small>
                              </div>

                            </div>

                            <hr className="opacity-25" />

                            <div>
                              <small className="text-success fw-bold text-uppercase">
                                Skills & Contributions
                              </small>

                              <p className="text-secondary mt-2 mb-0">
                                {v.skills || 'Community volunteer'}
                              </p>
                            </div>

                          </div>
                        </div>
                      </div>
                    ))}

                  </div>
                )
              )}
            </Async>

          </div>

          {/* Registration Form */}
          <div className="col-lg-4">

            <div className="card border-0 shadow-sm rounded-4 sticky-lg-top"
              style={{ top: '100px' }}>

              <div className="card-body p-4">

                <div className="text-center mb-4">
                  <div className="bg-success-subtle text-success rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                    style={{ width: 65, height: 65 }}>
                    <i className="bi bi-person-plus-fill fs-2"></i>
                  </div>

                  <h3 className="fw-bold">Become a Volunteer</h3>

                  <p className="text-secondary small mb-0">
                    Share your details and become part of our community.
                  </p>
                </div>

                {user ? (
                  <Form
                    button="Save My Details"
                    onSend={async (d) => {
                      await api('/volunteers', 'POST', d);
                      state.reload();
                    }}
                  >
                    <div className="alert alert-success small rounded-3">
                      <i className="bi bi-shield-check me-2"></i>
                      Your name, area and skills are public.
                      Only admins can see your phone number.
                    </div>

                    <Field
                      name="phone"
                      label="Phone Number"
                      type="tel"
                      max={15}
                    />

                    <Field
                      name="area"
                      label="Your Area"
                    />

                    <Field
                      name="skills"
                      label="How can you help?"
                      max={200}
                    />
                  </Form>
                ) : (
                  <div className="text-center">
                    <p className="text-secondary">
                      Please log in to register as a volunteer
                      and contribute to your community.
                    </p>

                    <Link to="/login" className="btn btn-success w-100 py-2">
                      Log In to Register
                      <i className="bi bi-arrow-right ms-2"></i>
                    </Link>

                    <p className="small text-secondary mt-3 mb-0">
                      New to Jan Awaaz? Join our community today.
                    </p>
                  </div>
                )}

              </div>
            </div>

          </div>

        </div>
        </section>

        {/* Bottom CTA */}
        <div className="bg-success-subtle  p-4 p-md-5 text-center mt-5">

          <i className="bi bi-people-fill display-4 text-success"></i>

          <h2 className="fw-bold mt-3">
            Every Helping Hand Matters
          </h2>

          <p className="text-secondary mx-auto mb-4"
            style={{ maxWidth: '600px' }}>
            Your time, knowledge and dedication can transform
            your neighbourhood. Start making a difference today.
          </p>

          <Link to="/events" className="btn btn-success px-4">
            Explore Volunteer Events
            <i className="bi bi-arrow-right ms-2"></i>
          </Link>

        </div>

      
    </>
  );
}
