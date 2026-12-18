export default function Badge({ status }) {
  return <span className="badge" data-status={status}>{status}</span>;
}
