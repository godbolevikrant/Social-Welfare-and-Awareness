
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api, formatDate } from '../lib/api.js';
import useData from '../lib/useData.js';
import { CATEGORY_ICONS } from '../lib/constants.js';
import { useAuth } from '../context/AuthContext.jsx';
import Async from '../components/Async.jsx';
import Badge from '../components/Badge.jsx';
import { Form, Field } from '../components/Form.jsx';

export default function IssueDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const state = useData(`/issues/${id}`);
  const [msg, setMsg] = useState('');
  const [supporting, setSupporting] = useState(false);

  const support = async () => {
    setSupporting(true);
    setMsg('');

    try {
      await api(`/issues/${id}/support`, 'POST');
      await state.reload();
    } catch (e) {
      setMsg(e.message || 'Unable to support this issue.');
    } finally {
      setSupporting(false);
    }
  };

  return (
    <section className="container py-5">

      <Link
        to="/issues"
        className="text-decoration-none text-success fw-semibold d-inline-flex align-items-center gap-2 mb-4"
      >
        <i className="bi bi-arrow-left"></i>
        Back to all issues
      </Link>

      <Async state={state}>
        {(issue) => (
          <div className="row g-4">

            {/* Issue details */}
            <div className="col-lg-8">

              <div className="card border-0 shadow-sm rounded-4 mb-4">
                <div className="card-body p-4 p-md-5">

                  {/* Status and category */}
                  <div className="d-flex flex-wrap align-items-center gap-2 mb-4">
                    <Badge status={issue.status} />

                    <span className="badge bg-success-subtle text-success rounded-pill px-3 py-2">
                      {CATEGORY_ICONS[issue.category]} {issue.category}
                    </span>
                  </div>

                  <h1 className="fw-bold mb-3">{issue.title}</h1>

                  <div className="d-flex flex-wrap gap-3 text-secondary small mb-4">
                    <span>
                      <i className="bi bi-geo-alt-fill text-success me-2"></i>
                      {issue.area}
                    </span>
                    <span>
                      <i className="bi bi-calendar3 me-2"></i>
                      {formatDate(issue.createdAt)}
                    </span>
                  </div>

                  <hr className="my-4" />

                  <h5 className="fw-bold mb-3">
                    <i className="bi bi-card-text text-success me-2"></i>
                    Issue description
                  </h5>

                  <p className="text-secondary lh-lg mb-4" style={{ whiteSpace: 'pre-line' }}>
                    {issue.description}
                  </p>

                  {/* Support section */}
                  <div className="bg-success-subtle rounded-4 p-4">
                    <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
                      <div>
                        <h5 className="fw-bold mb-1">Facing the same problem?</h5>
                        <p className="text-secondary mb-0 small">
                          Support this report to show that your community is affected.
                        </p>
                      </div>

                      {user ? (
                        <button
                          className="btn btn-success rounded-3 px-4 flex-shrink-0"
                          onClick={support}
                          disabled={supporting}
                        >
                          {supporting ? (
                            <>
                              <span className="spinner-border spinner-border-sm me-2"></span>
                              Please wait...
                            </>
                          ) : (
                            <>
                              <i className="bi bi-hand-thumbs-up me-2"></i>
                              I see this too · {issue.supportersCount}
                            </>
                          )}
                        </button>
                      ) : (
                        <Link
                          to="/login"
                          className="btn btn-success rounded-3 px-4 flex-shrink-0"
                        >
                          <i className="bi bi-hand-thumbs-up me-2"></i>
                          Support · {issue.supportersCount}
                        </Link>
                      )}
                    </div>
                  </div>

                  {msg && (
                    <div className="alert alert-danger rounded-3 mt-3 mb-0">
                      {msg}
                    </div>
                  )}

                </div>
              </div>

              {/* Additional information */}
              <div className="card border-0 shadow-sm rounded-4">
                <div className="card-body p-4">
                  <h5 className="fw-bold mb-3">
                    <i className="bi bi-info-circle text-success me-2"></i>
                    About this report
                  </h5>
                  <p className="text-secondary mb-0">
                    Community members can support this report and share
                    additional information through the discussion section.
                    Together, we can help bring attention to local issues.
                  </p>
                </div>
              </div>

            </div>

            {/* Discussion */}
            <div className="col-lg-4">
              <div className="card border-0 shadow-sm rounded-4">
                <div className="card-body p-4">

                  <div className="d-flex align-items-center justify-content-between mb-4">
                    <h4 className="fw-bold mb-0">
                      <i className="bi bi-chat-dots text-success me-2"></i>
                      Discussion
                    </h4>
                    <span className="badge bg-light text-dark rounded-pill">
                      {issue.comments.length}
                    </span>
                  </div>

                  {/* Comments */}
                  {issue.comments.length === 0 ? (
                    <div className="text-center py-4">
                      <i className="bi bi-chat-square-text text-secondary display-5"></i>
                      <p className="fw-semibold mt-3 mb-1">No comments yet</p>
                      <p className="text-secondary small mb-0">
                        Be the first to join the discussion.
                      </p>
                    </div>
                  ) : (
                    <div className="d-flex flex-column gap-3 mb-4">
                      {issue.comments.map((c) => (
                        <div
                          className="border rounded-3 p-3"
                          key={c._id}
                        >
                          <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                            <strong className="text-dark">{c.name}</strong>
                            <small className="text-secondary text-nowrap">
                              {formatDate(c.createdAt)}
                            </small>
                          </div>
                          <p className="text-secondary mb-0" style={{ whiteSpace: 'pre-line' }}>
                            {c.body}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  <hr className="my-4" />

                  {/* Add comment */}
                  <h6 className="fw-bold mb-3">Add a comment</h6>

                  {user ? (
                    <Form
                      button="Post comment"
                      onSend={async (d) => {
                        await api(`/issues/${id}/comments`, 'POST', d);
                        await state.reload();
                      }}
                    >
                      <Field
                        name="body"
                        label="Your message"
                        as="textarea"
                        rows={4}
                        max={500}
                        placeholder="Share your thoughts or additional information..."
                      />
                    </Form>
                  ) : (
                    <div className="bg-light rounded-3 p-3 text-center">
                      <p className="text-secondary small mb-2">
                        Log in to participate in this discussion.
                      </p>
                      <Link to="/login" className="btn btn-outline-success btn-sm">
                        Log in to comment
                      </Link>
                    </div>
                  )}

                </div>
              </div>
            </div>

          </div>
        )}
      </Async>
    </section>
  );
}
