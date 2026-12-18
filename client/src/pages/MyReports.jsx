
import { Link } from 'react-router-dom';
import useData from '../lib/useData.js';
import PageHeader from '../components/PageHeader.jsx';
import Async from '../components/Async.jsx';
import IssueCard from '../components/IssueCard.jsx';

export default function MyReports() {
  const state = useData('/my-issues');

  return (
    <>
      <PageHeader
        title="My Reports"
        intro="Track your reported issues and follow their progress."
      />

      <section className="container py-5">

        {/* Page heading */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
          <div>
            <h3 className="fw-bold mb-1">Your submitted reports</h3>
            <p className="text-secondary mb-0">
              Stay updated on the issues you have raised.
            </p>
          </div>

          <Link to="/report" className="btn btn-success rounded-3 fw-semibold px-4">
            <i className="bi bi-plus-circle me-2"></i>
            Report an issue
          </Link>
        </div>

        {/* Reports */}
        <div className="row g-4">
          <Async state={state} empty="You have not reported anything yet.">
            {(list) => (
              list.length > 0 ? (
                list.map((issue) => (
                  <div className="col-12 col-md-6 col-xl-4" key={issue._id}>
                    <IssueCard issue={issue} />
                  </div>
                ))
              ) : null
            )}
          </Async>
        </div>

        {/* Bottom CTA */}
        <div className="bg-success-subtle rounded-4 p-4 p-md-5 mt-5 text-center">
          <i className="bi bi-people-fill text-success fs-1 mb-3 d-block"></i>
          <h4 className="fw-bold">See a problem in your neighbourhood?</h4>
          <p className="text-secondary mb-3">
            Raise your voice and help make your community better.
          </p>
          <Link to="/report" className="btn btn-success px-4 rounded-3">
            Submit a new report
          </Link>
        </div>

      </section>
    </>
  );
}
