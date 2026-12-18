
import { useState } from 'react';
import { api } from '../lib/api.js';
import PageHeader from '../components/PageHeader.jsx';
import { Form, Field } from '../components/Form.jsx';

const faqs = [
  {
    q: 'How can I report a neighbourhood issue?',
    a: 'Visit the Report an Issue page, enter the problem details and location, and submit your report.'
  },
  {
    q: 'Can I support an existing report?',
    a: 'Yes. Open any issue and click the I See This Too button to show your support.'
  },
  {
    q: 'How can I become a volunteer?',
    a: 'Visit the Volunteers page, log in to your account and submit your volunteer details.'
  },
  {
    q: 'How can I track my submitted reports?',
    a: 'Log in to your account and visit My Reports to check the status of your submitted issues.'
  },
  {
    q: 'How can I contact the Jan Awaaz team?',
    a: 'Use the contact form on this page to send your questions, suggestions or feedback.'
  }
];

export default function Contact() {
  const [activeFaq, setActiveFaq] = useState(0);

  return (
    <>
      <PageHeader
        title="Contact Us"
        intro="Questions, ideas or feedback? We are here to listen."
      />

      <section className="container py-5">

        {/* Intro */}
        <div className="text-center mb-5">
          <span className="badge bg-success-subtle text-success rounded-pill px-3 py-2 mb-3">
            <i className="bi bi-chat-dots-fill me-2"></i>
            Get in touch
          </span>

          <h2 className="fw-bold">We would love to hear from you</h2>
          <p className="text-secondary mx-auto" style={{ maxWidth: '650px' }}>
            Have a question, suggestion or idea to improve your neighbourhood?
            Contact our team and become part of the change.
          </p>
        </div>

        {/* Contact details */}
        <div className="row g-4 mb-5">

          <div className="col-12 col-md-4">
            <div className="card border-0 shadow-sm rounded-4 h-100">
              <div className="card-body p-4 text-center">
                <div className="bg-success-subtle text-success rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                  style={{ width: '60px', height: '60px' }}>
                  <i className="bi bi-envelope-fill fs-4"></i>
                </div>
                <h5 className="fw-bold">Email Us</h5>
                <p className="text-secondary small mb-2">
                  Send your questions and suggestions.
                </p>
                <a href="mailto:your-email@example.com"
                  className="text-success fw-semibold text-decoration-none">
                  janchetna@info.com
                </a>
                
              </div>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div className="card border-0 shadow-sm rounded-4 h-100">
              <div className="card-body p-4 text-center">
                <div className="bg-success-subtle text-success rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                  style={{ width: '60px', height: '60px' }}>
                  <i className="bi bi-telephone-fill fs-4"></i>
                </div>
                <h5 className="fw-bold">Call Us</h5>
                <p className="text-secondary small mb-2">
                  Get in touch with our team.
                </p>
                <span className="text-success fw-semibold">
                  +91 80879 92028
                </span>
               
              </div>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div className="card border-0 shadow-sm rounded-4 h-100">
              <div className="card-body p-4 text-center">
                <div className="bg-success-subtle text-success rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                  style={{ width: '60px', height: '60px' }}>
                  <i className="bi bi-geo-alt-fill fs-4"></i>
                </div>
                <h5 className="fw-bold">Our Location</h5>
                <p className="text-secondary small mb-2">
                  Find our organisation.
                </p>
                <span className="text-success fw-semibold">
                  Latur, Maharashtra, India
                </span>
                
              </div>
            </div>
          </div>

        </div>

        {/* Contact form and map */}
        <div className="row g-4 mb-5">

          {/* Contact form */}
          <div className="col-12 col-lg-6">
            <div className="card border-0 shadow-sm rounded-4 h-100">
              <div className="card-body p-4 p-md-5">

                <h4 className="fw-bold mb-2">
                  <i className="bi bi-send text-success me-2"></i>
                  Send us a message
                </h4>

                <p className="text-secondary small mb-4">
                  Fill in the form and share your thoughts with us.
                </p>

                <Form
                  button="Send Message"
                  onSend={(d) => api('/contact', 'POST', d)}
                >
                  <Field
                    name="name"
                    label="Full Name"
                    placeholder="Enter your name"
                    max={60}
                  />

                  <Field
                    name="email"
                    label="Email Address"
                    type="email"
                    placeholder="Enter your email"
                    max={120}
                  />

                  <Field
                    name="body"
                    label="Your Message"
                    as="textarea"
                    rows={5}
                    max={1000}
                    placeholder="Write your message here..."
                  />
                </Form>

              </div>
            </div>
          </div>

          {/* Map */}
          <div className="col-12 col-lg-6">
            <div className="card border-0 shadow-sm rounded-4 overflow-hidden h-100">

              <div className="card-body p-4">
                <h4 className="fw-bold mb-2">
                  <i className="bi bi-map text-success me-2"></i>
                  Find Us
                </h4>
                <p className="text-secondary small mb-0">
                  Our organisation's location.
                </p>
              </div>

              <div className="ratio ratio-4x3 flex-grow-1">
                <iframe
                  title="Jan Awaaz location map"
                  src="https://www.google.com/maps?q=Latur,Maharashtra,India&output=embed"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                ></iframe>
              </div>

              <div className="p-3 bg-light">
                <i className="bi bi-geo-alt-fill text-success me-2"></i>
                Latur, Maharashtra, India
                <div className="mt-2">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Latur%2C+Maharashtra%2C+India"
                    target="_blank"
                    rel="noreferrer"
                    className="text-success fw-semibold text-decoration-none small"
                  >
                    Open in Google Maps
                    <i className="bi bi-arrow-up-right ms-1"></i>
                  </a>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* FAQs */}
        <div className="row justify-content-center">
          <div className="col-12 col-lg-9">

            <div className="text-center mb-4">
              <span className="badge bg-success-subtle text-success rounded-pill px-3 py-2 mb-3">
                Frequently Asked Questions
              </span>
              <h2 className="fw-bold">How can we help you?</h2>
              <p className="text-secondary">
                Find answers to common questions about Jan Awaaz.
              </p>
            </div>

            <div className="accordion">
              {faqs.map((faq, index) => (
                <div
                  className="accordion-item border-0 shadow-sm rounded-3 mb-3 overflow-hidden"
                  key={index}
                >
                  <h2 className="accordion-header">
                    <button
                      type="button"
                      className={`accordion-button fw-semibold ${
                        activeFaq === index ? '' : 'collapsed'
                      }`}
                      aria-expanded={activeFaq === index}
                      onClick={() =>
                        setActiveFaq(activeFaq === index ? -1 : index)
                      }
                    >
                      {faq.q}
                    </button>
                  </h2>

                  {activeFaq === index && (
                    <div className="accordion-body text-secondary">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* Bottom CTA */}
        <div className="bg-success text-white rounded-4 p-4 p-md-5 text-center mt-5">
          <i className="bi bi-people-fill fs-1 mb-3 d-block"></i>
          <h3 className="fw-bold">Together, we can make a difference.</h3>
          <p className="text-white-50 mb-4">
            Your voice matters. Take the first step towards a better neighbourhood.
          </p>
          <a href="/report" className="btn btn-light text-success fw-semibold px-4">
            Report an Issue
          </a>
        </div>

      </section>
    </>
  );
}
