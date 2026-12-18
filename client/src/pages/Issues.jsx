
import { useState } from 'react';
import useData from '../lib/useData.js';
import { CATEGORIES, STATUSES } from '../lib/constants.js';
import PageHeader from '../components/PageHeader.jsx';
import Async from '../components/Async.jsx';
import IssueCard from '../components/IssueCard.jsx';

export default function Issues() {
  const [f, setF] = useState({
    q: '',
    category: '',
    status: ''
  });

  const state = useData('/issues?' + new URLSearchParams(f));

  const set = (e) => {
    setF({ ...f, [e.target.name]: e.target.value });
  };

  const resetFilters = () => {
    setF({ q: '', category: '', status: '' });
  };

  return (
    <>
      {/* Page Header */}
      <PageHeader
        title="Local Issues"
        intro="Browse what neighbours have reported and track the progress of community improvements."
      />

      <section className="container py-5">

        {/* Search and Filters */}
        <div className="card border-0 shadow-sm rounded-4 mb-5">
          <div className="card-body p-4">

            <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
              <div>
                <h5 className="fw-bold mb-1">Find Community Issues</h5>
                <p className="text-secondary small mb-0">
                  Search and filter reports in your neighbourhood.
                </p>
              </div>

              <button
                type="button"
                className="btn btn-outline-secondary btn-sm"
                onClick={resetFilters}
              >
                <i className="bi bi-arrow-counterclockwise me-1"></i>
                Clear Filters
              </button>
            </div>

            <div className="row g-3">

              {/* Search */}
              <div className="col-lg-4 col-md-12">
                <label className="form-label fw-semibold">
                  Search by area
                </label>

                <div className="input-group">
                  <span className="input-group-text bg-light border-end-0">
                    <i className="bi bi-search text-secondary"></i>
                  </span>

                  <input
                    type="text"
                    name="q"
                    className="form-control bg-light border-start-0"
                    placeholder="Enter area or location..."
                    value={f.q}
                    onChange={set}
                  />
                </div>
              </div>

              {/* Category */}
              <div className="col-lg-4 col-md-6">
                <label className="form-label fw-semibold">
                  Category
                </label>

                <select
                  name="category"
                  className="form-select bg-light"
                  value={f.category}
                  onChange={set}
                >
                  <option value="">All Categories</option>
                  {CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              {/* Status */}
              <div className="col-lg-4 col-md-6">
                <label className="form-label fw-semibold">
                  Issue Status
                </label>

                <select
                  name="status"
                  className="form-select bg-light"
                  value={f.status}
                  onChange={set}
                >
                  <option value="">All Statuses</option>
                  {STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>

            </div>
          </div>
        </div>

        {/* Issue Listing Header */}
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
          <div>
            <span className="text-success fw-bold small text-uppercase">
              Community Reports
            </span>
            <h3 className="fw-bold mt-1 mb-0">Reported Issues</h3>
          </div>

          <span className="badge bg-success-subtle text-success px-3 py-2 rounded-pill">
            <i className="bi bi-people me-1"></i>
            Community Updates
          </span>
        </div>

        {/* Issues */}
        <Async state={state} empty="No matching issues found. Try changing your filters.">
          {(list) => (
            list.length === 0 ? null : (
              <div className="row g-4">
                {list.map((issue) => (
                  <div className="col-lg-4 col-md-6" key={issue._id}>
                    <IssueCard issue={issue} />
                  </div>
                ))}
              </div>
            )
          )}
        </Async>

      </section>
    </>
  );
}
