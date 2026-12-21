const Incident = require('../models/Incident');
const { SEVERITIES, STATUSES } = require('../models/Incident');

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Only allow these fields from the client (prevents mass-assignment of other fields)
const pick = (body) => {
  const allowed = ['title', 'description', 'service', 'severity', 'status', 'assignee'];
  return Object.fromEntries(Object.entries(body).filter(([k]) => allowed.includes(k)));
};

// GET /api/incidents?status=&severity=&search=&page=&limit=
exports.getIncidents = async (req, res, next) => {
  try {
    const { status, severity, search } = req.query;
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit) || 10, 1), 50);

    const filter = {};
    if (status) {
      if (!STATUSES.includes(status)) return res.status(400).json({ message: 'Invalid status filter' });
      filter.status = status;
    }
    if (severity) {
      if (!SEVERITIES.includes(severity)) return res.status(400).json({ message: 'Invalid severity filter' });
      filter.severity = severity;
    }
    if (search) {
      const rx = new RegExp(escapeRegex(search), 'i');
      filter.$or = [{ title: rx }, { service: rx }];
    }

    const [data, total] = await Promise.all([
      Incident.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
      Incident.countDocuments(filter),
    ]);

    res.json({ data, total, page, pages: Math.ceil(total / limit) || 1 });
  } catch (err) {
    next(err);
  }
};

// GET /api/incidents/stats
exports.getStats = async (req, res, next) => {
  try {
    const rows = await Incident.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]);
    const stats = { open: 0, investigating: 0, resolved: 0 };
    rows.forEach((r) => { stats[r._id] = r.count; });
    res.json(stats);
  } catch (err) {
    next(err);
  }
};

exports.getIncident = async (req, res, next) => {
  try {
    const incident = await Incident.findById(req.params.id);
    if (!incident) return res.status(404).json({ message: 'Incident not found' });
    res.json(incident);
  } catch (err) {
    next(err);
  }
};

exports.createIncident = async (req, res, next) => {
  try {
    const payload = pick(req.body);
    if (payload.status === 'resolved') payload.resolvedAt = new Date();
    const incident = await Incident.create(payload);
    res.status(201).json(incident);
  } catch (err) {
    next(err);
  }
};

exports.updateIncident = async (req, res, next) => {
  try {
    const payload = pick(req.body);
    // Keep resolvedAt consistent with status
    if (payload.status === 'resolved') payload.resolvedAt = new Date();
    else if (payload.status) payload.resolvedAt = null;

    const incident = await Incident.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    });
    if (!incident) return res.status(404).json({ message: 'Incident not found' });
    res.json(incident);
  } catch (err) {
    next(err);
  }
};

exports.deleteIncident = async (req, res, next) => {
  try {
    const incident = await Incident.findByIdAndDelete(req.params.id);
    if (!incident) return res.status(404).json({ message: 'Incident not found' });
    res.json({ message: 'Incident deleted' });
  } catch (err) {
    next(err);
  }
};
