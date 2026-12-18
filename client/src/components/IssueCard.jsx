
import { Link } from 'react-router-dom';
import Badge from './Badge.jsx';
import { CATEGORY_ICONS } from '../lib/constants.js';
import { formatDate } from '../lib/api.js';

export default function IssueCard({ issue }) {
  const imageUrl = issue.image || null;

  return (
    <Link
      to={`/issues/${issue._id}`}
      className="card h-100 border-0 shadow-sm rounded-4 text-decoration-none text-dark overflow-hidden"
    >

      {/* Issue image */}
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={issue.title}
          className="card-img-top"
          style={{
            height: '200px',
            width: '100%',
            objectFit: 'cover',
          }}
          onError={(e) => {
            console.error('Image loading failed:', imageUrl);
            e.currentTarget.style.display = 'none';
          }}
        />
      ) : (
        <div
          className="bg-light d-flex align-items-center justify-content-center"
          style={{ height: '150px' }}
        >
          <i className="bi bi-image text-secondary display-4"></i>
        </div>
      )}

      <div className="card-body p-4 d-flex flex-column">

        {/* Status and category */}
        <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
          <Badge status={issue.status} />

          <span className="badge bg-success-subtle text-success rounded-pill px-3 py-2">
            {CATEGORY_ICONS[issue.category]} {issue.category}
          </span>
        </div>

        {/* Issue title */}
        <h5 className="fw-bold mb-3">
          {issue.title}
        </h5>

        {/* Location and date */}
        <div className="d-flex flex-column gap-2 text-secondary small mb-4">
          <span>
            <i className="bi bi-geo-alt-fill text-success me-2"></i>
            {issue.area}
          </span>

          <span>
            <i className="bi bi-calendar3 me-2"></i>
            {formatDate(issue.createdAt)}
          </span>
        </div>

        {/* Support count */}
        <div className="mt-auto border-top pt-3 d-flex align-items-center justify-content-between">
          <span className="text-secondary small">
            <i className="bi bi-people-fill text-success me-2"></i>
            {issue.supportersCount} neighbours support this
          </span>

          <span className="text-success fw-semibold small">
            View details <i className="bi bi-arrow-right ms-1"></i>
          </span>
        </div>

      </div>
    </Link>
  );
}
