import { useState, useEffect } from 'react';

const empty = { title: '', service: '', description: '', severity: 'medium', status: 'open', assignee: '' };

export default function IncidentForm({ editing, onSubmit, onCancel }) {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => { setForm(editing ? { ...empty, ...editing } : empty); setError(''); }, [editing]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    // Client-side validation (server validates again)
    if (form.title.trim().length < 3) return setError('Title must be at least 3 characters');
    if (!form.service.trim()) return setError('Affected service is required');
    setSaving(true);
    try {
      await onSubmit(form);
      setForm(empty);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="card form" onSubmit={submit}>
      <h2>{editing ? 'Edit incident' : 'Report new incident'}</h2>
      {error && <p className="error">{error}</p>}
      <input name="title" placeholder="Title *" value={form.title} onChange={change} maxLength={100} />
      <input name="service" placeholder="Affected service * (e.g. auth-service)" value={form.service} onChange={change} />
      <textarea name="description" placeholder="Description" rows={3} value={form.description} onChange={change} />
      <div className="row">
        <select name="severity" value={form.severity} onChange={change}>
          {['low', 'medium', 'high', 'critical'].map((s) => <option key={s}>{s}</option>)}
        </select>
        <select name="status" value={form.status} onChange={change}>
          {['open', 'investigating', 'resolved'].map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <input name="assignee" placeholder="Assignee" value={form.assignee} onChange={change} />
      <div className="row">
        <button type="submit" disabled={saving}>{saving ? 'Saving...' : editing ? 'Update' : 'Create'}</button>
        {editing && <button type="button" className="secondary" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
