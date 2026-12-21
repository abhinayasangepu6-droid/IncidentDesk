import { useState, useEffect, useCallback } from 'react';
import * as api from './api';
import IncidentForm from './components/IncidentForm.jsx';
import IncidentList from './components/IncidentList.jsx';

export default function App() {
  const [incidents, setIncidents] = useState([]);
  const [stats, setStats] = useState({ open: 0, investigating: 0, resolved: 0 });
  const [filters, setFilters] = useState({ status: '', severity: '', search: '' });
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page, limit: 5 };
      Object.entries(filters).forEach(([k, v]) => v && (params[k] = v));
      const [list, s] = await Promise.all([api.fetchIncidents(params), api.fetchStats()]);
      setIncidents(list.data);
      setPages(list.pages);
      setStats(s);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters, page]);

  useEffect(() => { load(); }, [load]);

  const changeFilter = (e) => { setPage(1); setFilters({ ...filters, [e.target.name]: e.target.value }); };

  const save = async (data) => {
    const { _id, createdAt, updatedAt, __v, resolvedAt, ...payload } = data;
    if (editing) await api.updateIncident(editing._id, payload);
    else await api.createIncident(payload);
    setEditing(null);
    await load();
  };

  const remove = async (i) => {
    if (!window.confirm(`Delete "${i.title}"?`)) return;
    try { await api.deleteIncident(i._id); await load(); } catch (err) { setError(err.message); }
  };

  const changeStatus = async (i, status) => {
    try { await api.updateIncident(i._id, { status }); await load(); } catch (err) { setError(err.message); }
  };

  return (
    <div className="container">
      <header>
        <h1>IncidentDesk</h1>
        <p>Track and resolve service incidents</p>
      </header>

      <div className="stats">
        {Object.entries(stats).map(([k, v]) => (
          <div key={k} className="card stat"><span>{v}</span>{k}</div>
        ))}
      </div>

      <div className="layout">
        <IncidentForm editing={editing} onSubmit={save} onCancel={() => setEditing(null)} />
        <section>
          <div className="card filters">
            <input name="search" placeholder="Search title or service" value={filters.search} onChange={changeFilter} />
            <select name="status" value={filters.status} onChange={changeFilter}>
              <option value="">All statuses</option>
              {['open', 'investigating', 'resolved'].map((s) => <option key={s}>{s}</option>)}
            </select>
            <select name="severity" value={filters.severity} onChange={changeFilter}>
              <option value="">All severities</option>
              {['low', 'medium', 'high', 'critical'].map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          {error && <p className="error">{error}</p>}
          {loading ? <p className="empty">Loading...</p> : (
            <IncidentList incidents={incidents} onEdit={setEditing} onDelete={remove} onStatusChange={changeStatus} />
          )}
          <div className="pager">
            <button className="secondary" disabled={page <= 1} onClick={() => setPage(page - 1)}>Prev</button>
            <span>Page {page} of {pages}</span>
            <button className="secondary" disabled={page >= pages} onClick={() => setPage(page + 1)}>Next</button>
          </div>
        </section>
      </div>
    </div>
  );
}
