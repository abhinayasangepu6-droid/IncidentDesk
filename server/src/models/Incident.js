const mongoose = require('mongoose');

const SEVERITIES = ['low', 'medium', 'high', 'critical'];
const STATUSES = ['open', 'investigating', 'resolved'];

const incidentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters'],
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
      default: '',
    },
    service: {
      type: String,
      required: [true, 'Affected service is required'],
      trim: true,
      maxlength: [50, 'Service name cannot exceed 50 characters'],
    },
    severity: { type: String, enum: SEVERITIES, default: 'medium' },
    status: { type: String, enum: STATUSES, default: 'open' },
    assignee: { type: String, trim: true, maxlength: [100, 'Assignee cannot exceed 100 characters'], default: '' },
    resolvedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

incidentSchema.pre('validate', function maintainResolvedAt() {
  if (this.status === 'resolved') {
    if (!this.resolvedAt) this.resolvedAt = new Date();
  } else {
    this.resolvedAt = null;
  }
});

const maintainResolvedAtInQuery = function maintainResolvedAtInQuery() {
  const update = this.getUpdate();
  if (!update || typeof update !== 'object') return;

  const status = update.$set && update.$set.status !== undefined
    ? update.$set.status
    : update.status;
  if (status === undefined) return;

  update.$set = update.$set || {};
  update.$set.resolvedAt = status === 'resolved' ? new Date() : null;
  this.setUpdate(update);
};

incidentSchema.pre('findOneAndUpdate', maintainResolvedAtInQuery);
incidentSchema.pre('updateOne', maintainResolvedAtInQuery);
incidentSchema.pre('updateMany', maintainResolvedAtInQuery);

module.exports = mongoose.model('Incident', incidentSchema);
module.exports.SEVERITIES = SEVERITIES;
module.exports.STATUSES = STATUSES;
