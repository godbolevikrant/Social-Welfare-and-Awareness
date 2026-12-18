
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api.js';
import { CATEGORIES } from '../lib/constants.js';
import PageHeader from '../components/PageHeader.jsx';
import { Form, Field } from '../components/Form.jsx';

export default function Report() {
  const go = useNavigate();

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState('');

  // Generate and clean up image preview
  useEffect(() => {
    if (!image) {
      setPreview('');
      return;
    }

    const url = URL.createObjectURL(image);
    setPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [image]);

  const removeImage = () => {
    setImage(null);
  };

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
                    const formData = new FormData();

                    Object.entries(d).forEach(([key, value]) => {
                      formData.append(key, value);
                    });

                    const result = await api('/issues', 'POST', formData);

                    go(`/issues/${result._id}`);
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

                  {/* Category */}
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
                      <option value="">Let AI Decide</option>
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

                  {/* Live image capture */}
                  <div className="mb-4">
                    <label className="form-label fw-semibold">
                      <i className="bi bi-camera-fill text-success me-2"></i>
                      Capture issue image
                    </label>

                    <p className="text-secondary small">
                      Take a live photo of the issue or choose an existing image.
                    </p>

                    <label
                      htmlFor="issueImage"
                      className="border border-2 border-success border-dashed rounded-4 p-4 text-center d-block"
                      style={{ cursor: 'pointer', background: '#f8fff9' }}
                    >
                      <i className="bi bi-camera display-5 text-success"></i>

                      <h6 className="fw-bold mt-2 mb-1">
                        Capture or Upload Image
                      </h6>

                      <span className="text-secondary small">
                        JPG, PNG or other supported image formats
                      </span>

                      <input
                        id="issueImage"
                        type="file"
                        name="image"
                        accept="image/*"
                        capture="environment"
                        className="d-none"
                        onChange={(e) => {
                          setImage(e.target.files?.[0] || null);
                        }}
                      />
                    </label>

                    {/* Image preview */}
                    {preview && (
                      <div className="mt-3 position-relative">
                        <img
                          src={preview}
                          alt="Issue preview"
                          className="img-fluid rounded-4 shadow-sm"
                          style={{
                            width: '100%',
                            maxHeight: '300px',
                            objectFit: 'cover'
                          }}
                        />

                        <button
                          type="button"
                          className="btn btn-danger btn-sm rounded-circle position-absolute top-0 end-0 m-2"
                          onClick={removeImage}
                          aria-label="Remove image"
                        >
                          <i className="bi bi-trash"></i>
                        </button>

                        <p className="small text-success mt-2 mb-0">
                          <i className="bi bi-check-circle-fill me-1"></i>
                          Image selected successfully
                        </p>
                      </div>
                    )}
                  </div>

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
