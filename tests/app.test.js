const request = require('supertest');
const app = require('../src/app');

describe('DevSecOps Node API', () => {
  test('GET /health should return healthy status', async () => {
    const response = await request(app).get('/health');

    expect(response.statusCode).toBe(200);
    expect(response.body.status).toBe('healthy');
  });

  test('GET /api/users should return users', async () => {
    const response = await request(app).get('/api/users');

    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.length).toBeGreaterThan(0);
  });

  test('GET /api/users/999 should return 404', async () => {
    const response = await request(app).get('/api/users/999');

    expect(response.statusCode).toBe(404);
  });
});
