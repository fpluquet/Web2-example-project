import request from 'supertest';
import { app } from '../../src/app.js';
import '../helpers/testSetup.js';

describe('GET /', () => {
  it('should serve the static front-end index page', async () => {
    const res = await request(app)
      .get('/')
      .expect(200);

    expect(res.headers['content-type']).toMatch(/html/);
    expect(res.text).toContain('<!DOCTYPE html>');
    expect(res.text).toContain('/index.js');
  });
});
