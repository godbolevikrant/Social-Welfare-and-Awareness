// Shows loading, error and empty states, then calls children(data)
export default function Async({ state, empty, children }) {
  const { data, error } = state;
  if (error) return <p className="notice error" role="alert">{error}</p>;
  if (!data) return <div className="grid" aria-busy="true"><div className="skeleton" /><div className="skeleton" /><div className="skeleton" /></div>;
  if (empty && Array.isArray(data) && !data.length) return <p className="notice">{empty}</p>;
  return children(data);
}
