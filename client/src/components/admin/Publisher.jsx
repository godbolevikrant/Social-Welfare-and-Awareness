
import { api } from '../../lib/api.js';
import { Form, Field } from '../Form.jsx';

export default function Publisher() {
  return (
    <div>
      {/* Heading */}
      <div className="mb-4">
        <h4 className="fw-bold mb-1">
          <i className="bi bi-pencil-square text-success me-2"></i>
          Content Management
        </h4>
        <p className="text-secondary small mb-0">
          Publish awareness articles and organise community events.
        </p>
      </div>

      <div className="row g-4">

        {/* Publish Article */}
        <div className="col-12 col-xl-6">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4 p-md-4">

              <div className="d-flex align-items-center gap-3 mb-4">
                <div
                  className="bg-success-subtle text-success rounded-3 d-flex align-items-center justify-content-center"
                  style={{ width: '50px', height: '50px' }}
                >
                  <i className="bi bi-journal-text fs-4"></i>
                </div>

                <div>
                  <h5 className="fw-bold mb-1">Publish Article</h5>
                  <p className="text-secondary small mb-0">
                    Share useful information and awareness.
                  </p>
                </div>
              </div>

              <Form
                button="Publish Article"
                onSend={(d) => api('/posts', 'POST', d)}
              >
                <Field
                  name="title"
                  label="Article Title"
                  placeholder="Enter an informative title"
                  max={120}
                />

                <Field
                  name="body"
                  label="Article Content"
                  as="textarea"
                  rows={7}
                  max={3000}
                  placeholder="Write your awareness article here..."
                />
              </Form>

            </div>
          </div>
        </div>

        {/* Add Event */}
        <div className="col-12 col-xl-6">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4 p-md-4">

              <div className="d-flex align-items-center gap-3 mb-4">
                <div
                  className="bg-primary-subtle text-primary rounded-3 d-flex align-items-center justify-content-center"
                  style={{ width: '50px', height: '50px' }}
                >
                  <i className="bi bi-calendar-event fs-4"></i>
                </div>

                <div>
                  <h5 className="fw-bold mb-1">Create Event</h5>
                  <p className="text-secondary small mb-0">
                    Organise volunteer activities and drives.
                  </p>
                </div>
              </div>

              <Form
                button="Create Event"
                onSend={(d) => api('/events', 'POST', d)}
              >
                <Field
                  name="title"
                  label="Event Name"
                  placeholder="e.g. Community Clean-up Drive"
                  max={120}
                />

                <Field
                  name="place"
                  label="Event Location"
                  placeholder="Enter event location"
                  max={120}
                />

                <Field
                  name="date"
                  label="Event Date"
                  type="date"
                />

                <Field
                  name="details"
                  label="Event Details"
                  as="textarea"
                  rows={4}
                  max={1000}
                  placeholder="Describe the event and activities..."
                />
              </Form>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
