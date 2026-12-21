const Incident = require('../models/Incident');
const { SEVERITIES, STATUSES } = require('../models/Incident');

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const isPlainObject = (value) => value !== null && typeof value === 'object'
  && !Array.isArray(value)
  && (Object.getPrototypeOf(value) === Object.prototype || Object.getPrototypeOf(value) === null);

// Only allow these fields from the client (prevents mass-assignment of other fields)
const pick = (body) => {
  if (!isPlainObject(body)) return {};
  const allowed = ['title', 'description', 'service', 'severity', 'status', 'assignee'];
  return Object.fromEntries(Object.entries(body).filter(([k]) => allowed.includes(k)));
};

const parsePositiveInteger = (value) => {
  if (typeof value !== 'string' || !/^[1-9]\d*$/.test(value)) return null;
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) ? parsed : null;
};

// GET /api/incidents?status=&severity=&search=&page=&limit=
exports.getIncidents = async (req, res, next) => {
  try {
    const { status, severity, search } = req.query;
    const page = req.query.page === undefined ? 1 : parsePositiveInteger(req.query.page);
    const requestedLimit = req.query.limit === undefined ? 10 : parsePositiveInteger(req.query.limit);
    if (page === null) return res.status(400).json({ message: 'Invalid page value' });
    if (requestedLimit === null) return res.status(400).json({ message: 'Invalid limit value' });
    const limit = Math.min(requestedLimit, 50);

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
      if (typeof search !== 'string' || search.length > 100) {
        return res.status(400).json({ message: 'Invalid search value' });
      }
      const rx = new RegExp(escapeRegex(search), 'i');
      filter.$or = [{ title: rx }, { service: rx }];
    } else if (search !== undefined && typeof search !== 'string') {
      return res.status(400).json({ message: 'Invalid search value' });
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
    if (!isPlainObject(req.body)) return res.status(400).json({ message: 'Request body must be a JSON object' });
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
    if (!isPlainObject(req.body)) return res.status(400).json({ message: 'Request body must be a JSON object' });
    if (Object.keys(payload).length === 0) {
      return res.status(400).json({ message: 'Update must include at least one supported field' });
    }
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
