import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api.js';
import { CATEGORIES } from '../lib/constants.js';
import PageHeader from '../components/PageHeader.jsx';
import { Form, Field } from '../components/Form.jsx';

export default function Report() {
  const go = useNavigate();

  return (
    <>
      <PageHeader
        title="Report an issue"
        intro="Tell us what is wrong and where. Leave the category empty and we will detect it."
      />

      <section className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-8 col-xl-7">

            {/* Information banner */}
            <div className="alert alert-success border-0 rounded-4 d-flex align-items-start gap-3 mb-4">
              <i className="bi bi-info-circle-fill fs-4"></i>
              <div>
                <strong>Help improve your neighbourhood</strong>
                <p className="mb-0 small">
                  Provide accurate details so the community and administrators
                  can understand and address the problem.
                </p>
              </div>
            </div>

            {/* Report form */}
            <div className="card border-0 shadow-sm rounded-4">
              <div className="card-body p-4 p-md-5">

                <div className="mb-4">
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <i className="bi bi-clipboard-plus text-success fs-4"></i>
                    <h4 className="fw-bold mb-0">Issue details</h4>
                  </div>
                  <p className="text-secondary small mb-0">
                    Fields marked as required by the form must be completed.
                  </p>
                </div>

                <Form
                  button="Submit report"
                  onSend={async (d) => {
                    go(`/issues/${(await api('/issues', 'POST', d))._id}`);
                  }}
                >
                  <Field
                    name="title"
                    label="What is the problem?"
                    placeholder="e.g. Overflowing garbage bin"
                  />

                  <Field
                    name="area"
                    label="Location"
                    placeholder="Street, area or nearby landmark"
                  />

                  <div className="mb-4">
                    <label htmlFor="category" className="form-label fw-semibold">
                      Issue category
                    </label>
                    <select
                      id="category"
                      name="category"
                      className="form-select rounded-3"
                      defaultValue=""
                    >
                      <option value="">Detect for me</option>
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <Field
                    name="description"
                    label="Description"
                    as="textarea"
                    rows={5}
                    max={1000}
                    placeholder="Describe the issue..."
                  />
                </Form>

              </div>
            </div>

            {/* Helpful note */}
            <div className="d-flex align-items-start gap-2 mt-4 text-secondary small">
              <i className="bi bi-shield-check text-success fs-5"></i>
              <p className="mb-0">
                Please provide clear and genuine information. It helps the
                community respond effectively.
              </p>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}