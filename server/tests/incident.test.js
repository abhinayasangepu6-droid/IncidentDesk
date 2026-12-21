process.env.NODE_ENV = 'test';
require('dotenv').config();
const mongoose = require('mongoose');
const request = require('supertest');
const app = require('../src/app');
const Incident = require('../src/models/Incident');

const valid = { title: 'API latency spike', service: 'payments-api', severity: 'high' };

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI_TEST || 'mongodb://127.0.0.1:27017/incidentdesk_test');
});
beforeEach(async () => { await Incident.deleteMany({}); });
afterAll(async () => { await mongoose.connection.dropDatabase(); await mongoose.disconnect(); });

describe('POST /api/incidents', () => {
  it('creates an incident with defaults', async () => {
    const res = await request(app).post('/api/incidents').send(valid);
    expect(res.status).toBe(201);
    expect(res.body.status).toBe('open');
    expect(await Incident.countDocuments()).toBe(1);
  });
  it('rejects missing required fields', async () => {
    const res = await request(app).post('/api/incidents').send({ title: 'ab' });
    expect(res.status).toBe(400);
    expect(res.body.errors.length).toBeGreaterThan(0);
  });
  it('rejects invalid severity', async () => {
    const res = await request(app).post('/api/incidents').send({ ...valid, severity: 'huge' });
    expect(res.status).toBe(400);
  });
});

describe('GET /api/incidents', () => {
  it('filters by severity and searches by title', async () => {
    await Incident.create([valid, { title: 'Disk full', service: 'db', severity: 'low' }]);
    const a = await request(app).get('/api/incidents?severity=low');
    expect(a.body.total).toBe(1);
    const b = await request(app).get('/api/incidents?search=latency');
    expect(b.body.data[0].title).toBe(valid.title);
  });
  it('rejects invalid filter value', async () => {
    const res = await request(app).get('/api/incidents?status=nope');
    expect(res.status).toBe(400);
  });
});

describe('PUT/DELETE /api/incidents/:id', () => {
  it('sets resolvedAt when resolved, clears when reopened', async () => {
    const inc = await Incident.create(valid);
    const r1 = await request(app).put(`/api/incidents/${inc._id}`).send({ status: 'resolved' });
    expect(r1.body.resolvedAt).toBeTruthy();
    const r2 = await request(app).put(`/api/incidents/${inc._id}`).send({ status: 'open' });
    expect(r2.body.resolvedAt).toBeNull();
  });
  it('returns 400 for bad id and 404 for unknown id', async () => {
    expect((await request(app).get('/api/incidents/123')).status).toBe(400);
    expect((await request(app).get(`/api/incidents/${new mongoose.Types.ObjectId()}`)).status).toBe(404);
  });
  it('deletes an incident', async () => {
    const inc = await Incident.create(valid);
    expect((await request(app).delete(`/api/incidents/${inc._id}`)).status).toBe(200);
    expect(await Incident.countDocuments()).toBe(0);
  });
});
