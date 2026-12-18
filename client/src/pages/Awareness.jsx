
import useData from '../lib/useData.js';
import { formatDate } from '../lib/api.js';
import PageHeader from '../components/PageHeader.jsx';
import Async from '../components/Async.jsx';

export default function Awareness() {
  const state = useData('/posts');

  return (
    <>
      {/* Page Header */}
      <PageHeader
        title="Awareness"
        intro="Short reads on keeping our neighbourhoods clean, safe and green."
      />

      <section className="container py-5">

        {/* Section Heading */}
        <div className="text-center mb-5">
          <span className="badge bg-success-subtle text-success rounded-pill px-3 py-2 mb-3">
            Community Knowledge
          </span>

          <h2 className="fw-bold display-6">
            Learn. Share. Make a Difference.
          </h2>

          <p className="text-secondary mx-auto" style={{ maxWidth: '650px' }}>
            Explore useful information, practical tips and ideas
            to build a cleaner, greener and healthier neighbourhood.
          </p>
        </div>

        {/* Articles */}
        <Async state={state} empty="No articles available yet.">
          {(list) => (
            list.length === 0 ? null : (
              <div className="row g-4">

                {list.map((p) => (
                  <div className="col-lg-6 col-xl-4" key={p._id}>
                    <article className="card border-0 shadow-sm rounded-4 h-100">

                      <div className="card-body p-4 d-flex flex-column">

                        {/* Article Date */}
                        <div className="d-flex align-items-center gap-2 text-success mb-3">
                          <i className="bi bi-calendar3"></i>
                          <small className="fw-semibold">
                            {formatDate(p.createdAt)}
                          </small>
                        </div>

                        {/* Article Title */}
                        <h4 className="fw-bold text-dark mb-3">
                          {p.title}
                        </h4>

                        {/* Article Content */}
                        <p
                          className="text-secondary lh-lg mb-0"
                          style={{
                            whiteSpace: 'pre-line',
                            overflowWrap: 'anywhere'
                          }}
                        >
                          {p.body}
                        </p>

                      </div>

                      <div className="card-footer bg-white border-0 px-4 pb-4 pt-0">
                        <div className="d-flex align-items-center gap-2 text-success">
                          <i className="bi bi-bookmark-check"></i>
                          <small className="fw-semibold">
                            Jan Awaaz Community
                          </small>
                        </div>
                      </div>

                    </article>
                  </div>
                ))}

              </div>
            )
          )}
        </Async>

        {/* Bottom CTA */}
        <div className="bg-success-subtle rounded-4 p-4 p-md-5 text-center mt-5">
          <i className="bi bi-lightbulb text-success display-4"></i>

          <h3 className="fw-bold mt-3">
            Knowledge Creates Change
          </h3>

          <p className="text-secondary mb-4">
            Stay informed, spread awareness and inspire your neighbours
            to take action.
          </p>

          <a href="/issues" className="btn btn-success px-4">
            Explore Community Issues
            <i className="bi bi-arrow-right ms-2"></i>
          </a>
        </div>

      </section>
    </>
  );
}
