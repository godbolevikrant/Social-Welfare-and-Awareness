
import { api, formatDate } from '../../lib/api.js';
import useData from '../../lib/useData.js';
import { STATUSES } from '../../lib/constants.js';
import { CATEGORY_ICONS } from '../../lib/constants.js';
import Async from '../Async.jsx';

export default function IssueManager() {
  const state = useData('/issues');

  const act = (promise) =>
    promise.then(() => state.reload()).catch((e) => alert(e.message));

  const updateStatus = (id, status) => {
    act(api(`/issues/${id}`, 'PATCH', { status }));
  };

  const deleteIssue = (id) => {
    if (window.confirm('Are you sure you want to delete this issue?')) {
      act(api(`/issues/${id}`, 'DELETE'));
    }
  };

  return (
    <div>

      {/* Heading */}
      <div className="mb-4">
        <h4 className="fw-bold mb-1">
          <i className="bi bi-clipboard-check text-success me-2"></i>
          Manage Issues
        </h4>
        <p className="text-secondary small mb-0">
          Review reported issues and update their status.
        </p>
      </div>

      <Async state={state} empty="No issues reported yet.">
        {(issues) => (
          <div className="d-flex flex-column gap-3">
            {issues.map((issue) => (
              <div
                className="card border-0 shadow-sm rounded-4"
                key={issue._id}
              >
                <div className="card-body p-3 p-md-4">

                  <div className="row align-items-center g-3">

                    {/* Issue information */}
                    <div className="col-12 col-lg-6">
                      <div className="d-flex align-items-start gap-3">

                        <div
                          className="bg-success-subtle text-success rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                          style={{ width: '48px', height: '48px' }}
                        >
                          <i className="bi bi-exclamation-circle-fill fs-5"></i>
                        </div>

                        <div className="min-w-0">
                          <h6 className="fw-bold mb-2">{issue.title}</h6>

                          <p className="text-secondary small mb-2">
                            <i className="bi bi-geo-alt text-success me-1"></i>
                            {issue.area}
                          </p>

                          <div className="d-flex flex-wrap gap-2">
                            <span className="badge bg-light text-dark rounded-pill">
                              {CATEGORY_ICONS[issue.category]} {issue.category}
                            </span>

                            <span className="badge bg-light text-dark rounded-pill">
                              <i className="bi bi-calendar3 me-1"></i>
                              {formatDate(issue.createdAt)}
                            </span>
                          </div>
                        </div>

                      </div>
                    </div>

                    {/* Status and actions */}
                    <div className="col-12 col-lg-6">
                      <div className="d-flex flex-column flex-sm-row align-items-stretch align-items-sm-center justify-content-lg-end gap-2">

                        <div className="flex-grow-1" style={{ maxWidth: '220px' }}>
                          <label
                            htmlFor={`status-${issue._id}`}
                            className="form-label small fw-semibold mb-1"
                          >
                            Update status
                          </label>

                          <select
                            id={`status-${issue._id}`}
                            className="form-select rounded-3"
                            value={issue.status}
                            onChange={(e) =>
                              updateStatus(issue._id, e.target.value)
                            }
                          >
                            {STATUSES.map((status) => (
                              <option key={status} value={status}>
                                {status}
                              </option>
                            ))}
                          </select>
                        </div>

                        <button
                          type="button"
                          className="btn btn-outline-danger rounded-3 align-self-sm-end"
                          onClick={() => deleteIssue(issue._id)}
                        >
                          <i className="bi bi-trash3 me-1"></i>
                          Delete
                        </button>

                      </div>
                    </div>

                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Async>

    </div>
  );
}
