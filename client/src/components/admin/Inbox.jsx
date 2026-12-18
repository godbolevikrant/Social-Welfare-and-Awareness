
import useData from '../../lib/useData.js';
import { formatDate } from '../../lib/api.js';
import Async from '../Async.jsx';

export default function Inbox() {
  const messages = useData('/messages');
  const volunteers = useData('/volunteers/contacts');

  return (
    <div className="row g-4">

      {/* Messages */}
      <div className="col-12 col-lg-7">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <div>
            <h4 className="fw-bold mb-1">
              <i className="bi bi-envelope text-success me-2"></i>
              Messages
            </h4>
            <p className="text-secondary small mb-0">
              Messages received from community members.
            </p>
          </div>
        </div>

        <Async state={messages} empty="No messages received yet.">
          {(list) => (
            <div className="d-flex flex-column gap-3">
              {list.map((m) => (
                <div className="card border-0 shadow-sm rounded-4" key={m._id}>
                  <div className="card-body p-4">

                    <div className="d-flex align-items-start gap-3">
                      <div
                        className="bg-success-subtle text-success rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                        style={{ width: '45px', height: '45px' }}
                      >
                        <i className="bi bi-person-fill fs-5"></i>
                      </div>

                      <div className="flex-grow-1 min-w-0">
                        <div className="d-flex flex-column flex-sm-row justify-content-between gap-1 mb-2">
                          <h6 className="fw-bold mb-0">{m.name}</h6>
                          <small className="text-secondary">
                            <i className="bi bi-clock me-1"></i>
                            {formatDate(m.createdAt)}
                          </small>
                        </div>

                        <p className="text-secondary small mb-3 text-break">
                          <i className="bi bi-envelope me-2"></i>
                          {m.email}
                        </p>

                        <div className="bg-light rounded-3 p-3">
                          <p className="mb-0 text-secondary" style={{ whiteSpace: 'pre-line' }}>
                            {m.body}
                          </p>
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

      {/* Volunteer contacts */}
      <div className="col-12 col-lg-5">
        <div className="mb-3">
          <h4 className="fw-bold mb-1">
            <i className="bi bi-people text-success me-2"></i>
            Volunteer Contacts
          </h4>
          <p className="text-secondary small mb-0">
            Registered community volunteers.
          </p>
        </div>

        <Async state={volunteers} empty="No volunteers registered yet.">
          {(list) => (
            <div className="d-flex flex-column gap-3">
              {list.map((v) => (
                <div className="card border-0 shadow-sm rounded-4" key={v._id}>
                  <div className="card-body p-3">

                    <div className="d-flex align-items-center gap-3">
                      <div
                        className="bg-primary-subtle text-primary rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                        style={{ width: '48px', height: '48px' }}
                      >
                        <i className="bi bi-person-check-fill fs-5"></i>
                      </div>

                      <div className="flex-grow-1 min-w-0">
                        <h6 className="fw-bold mb-1">{v.name}</h6>

                        <p className="text-secondary small mb-1">
                          <i className="bi bi-geo-alt text-success me-1"></i>
                          {v.area}
                        </p>

                        <p className="text-secondary small mb-0 text-break">
                          <i className="bi bi-telephone text-success me-1"></i>
                          {v.phone}
                        </p>
                      </div>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          )}
        </Async>
      </div>

    </div>
  );
}
