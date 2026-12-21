export default function IncidentList({ incidents, onEdit, onDelete, onStatusChange }) {
  if (!incidents.length) return <p className="empty">No incidents found.</p>;

  return (
    <ul className="list">
      {incidents.map((i) => (
        <li key={i._id} className="card incident">
          <div className="top">
            <strong>{i.title}</strong>
            <span className={`badge sev-${i.severity}`}>{i.severity}</span>
          </div>
          <p className="meta">
            {i.service}{i.assignee && ` • ${i.assignee}`} • {new Date(i.createdAt).toLocaleString()}
          </p>
          {i.description && <p>{i.description}</p>}
          <div className="row">
            <select value={i.status} onChange={(e) => onStatusChange(i, e.target.value)}>
              {['open', 'investigating', 'resolved'].map((s) => <option key={s}>{s}</option>)}
            </select>
            <button className="secondary" onClick={() => onEdit(i)}>Edit</button>
            <button className="danger" onClick={() => onDelete(i)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
