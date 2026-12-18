
import { useState } from 'react';
import PageHeader from '../components/PageHeader.jsx';
import IssueManager from '../components/admin/IssueManager.jsx';
import Publisher from '../components/admin/Publisher.jsx';
import Inbox from '../components/admin/Inbox.jsx';

const tabs = [
  { name: 'Issues', icon: 'bi-exclamation-circle', component: IssueManager },
  { name: 'Publish', icon: 'bi-megaphone', component: Publisher },
  { name: 'Inbox', icon: 'bi-envelope', component: Inbox }
];

export default function Admin() {
  const [tab, setTab] = useState('Issues');

  const activeTab = tabs.find((t) => t.name === tab);
  const Panel = activeTab.component;

  return (
    <>
      <PageHeader
        title="Admin Dashboard"
        intro="Manage community reports, publish awareness content and respond to messages."
      />

      <section className="container py-5">

        {/* Dashboard heading */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
          <div>
            <h3 className="fw-bold mb-1">Administration</h3>
            <p className="text-secondary mb-0">
              Manage your Jan Awaaz platform.
            </p>
          </div>

          <span className="badge bg-success-subtle text-success rounded-pill px-3 py-2">
            <i className="bi bi-shield-check me-2"></i>
            Admin Panel
          </span>
        </div>

        {/* Tabs */}
        <div className="card border-0 shadow-sm rounded-4 mb-4">
          <div className="card-body p-2">
            <div
              className="nav nav-pills nav-fill gap-2"
              role="tablist"
              aria-label="Admin sections"
            >
              {tabs.map((t) => (
                <button
                  key={t.name}
                  type="button"
                  role="tab"
                  aria-selected={tab === t.name}
                  className={`nav-link rounded-3 fw-semibold py-3 ${
                    tab === t.name
                      ? 'active bg-success'
                      : 'text-secondary'
                  }`}
                  onClick={() => setTab(t.name)}
                >
                  <i className={`bi ${t.icon} me-2`}></i>
                  {t.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Active tab content */}
        <div
          className="card border-0 shadow-sm rounded-4"
          role="tabpanel"
        >
          <div className="card-body p-3 p-md-4">
            <Panel />
          </div>
        </div>

      </section>
    </>
  );
}
