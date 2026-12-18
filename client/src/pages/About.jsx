import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';

export default function About() {
  return (
    <>
      <PageHeader
        title="About Jan Chetna"
        intro="“Jan Chetna” means the people's voice."
      />

      <section className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-9 col-xl-8">

            {/* Introduction */}
            <div className="text-center mb-5">
              <span className="badge bg-success-subtle text-success rounded-pill px-3 py-2 mb-3">
                <i className="bi bi-people-fill me-2"></i>
                Community · Awareness · Action
              </span>

              <h2 className="fw-bold mb-3">
                Every neighbourhood deserves <span className="text-success">a voice.</span>
              </h2>

              <p className="lead text-secondary">
                Jan Chetna connects residents and turns everyday civic problems
                into collective action.
              </p>
            </div>

            {/* About content */}
            <div className="card border-0 shadow-sm rounded-4 mb-4">
              <div className="card-body p-4 p-md-5">
                <div className="d-flex align-items-start gap-3 mb-4">
                  <div className="bg-success-subtle text-success rounded-3 p-3">
                    <i className="bi bi-megaphone fs-4"></i>
                  </div>
                  <div>
                    <h4 className="fw-bold">Our Purpose</h4>
                    <p className="text-secondary mb-0">
                      Small problems like a blocked drain, a dark street or a
                      pile of waste often stay unresolved because nobody knows
                      who should hear about them. Jan Awaaz gives residents one
                      public place to report them, support each other and
                      follow progress until they are fixed.
                    </p>
                  </div>
                </div>

                <hr className="my-4" />

                <div className="d-flex align-items-start gap-3">
                  <div className="bg-success-subtle text-success rounded-3 p-3">
                    <i className="bi bi-tree fs-4"></i>
                  </div>
                  <div>
                    <h4 className="fw-bold">Beyond Reporting</h4>
                    <p className="text-secondary mb-0">
                      We also publish awareness articles and organise
                      volunteer drives, because a cleaner neighbourhood needs
                      both reports and people who show up.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            </div>
        </div>
            </section>

            {/* Call to action */}
            <div className="bg-success text-white  p-4 p-md-5 text-center">
              <i className="bi bi-heart-fill fs-1 mb-3 d-block"></i>
              <h3 className="fw-bold">Be the voice of your neighbourhood.</h3>
              <p className="text-white-50 mb-4">
                Your small action can make a meaningful difference.
              </p>
              <Link to="/report" className="btn btn-light text-success fw-semibold px-4 py-2">
                <i className="bi bi-plus-circle me-2"></i>
                Report an issue
              </Link>
            </div>

          
      
    </>
  );
}