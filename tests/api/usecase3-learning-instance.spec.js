// tests/api/usecase3-learning-instance.spec.js
require('dotenv').config();
const { test, expect } = require('@playwright/test');
const path = require('path');

// env helper
function required(name) {
  if (!process.env[name]) throw new Error(`Missing env var: ${name}`);
  return process.env[name];
}

const API_BASE = required('AA_API_BASE');
const LOGIN_PATH = required('AA_API_LOGIN_PATH');
const LI_CHECK_PATH = required('AA_API_LI_CHECK_PATH');
const LI_CREATE_PATH = required('AA_API_LI_CREATE_PATH');
const LI_GET_PATH = required('AA_API_LI_GET_PATH');

// payload template
const basePayload = require('../fixtures/learninginstance-payload.json');

test.describe('Use Case 3 - Learning Instance API', () => {
  test('create learning instance and validate via API', async ({ request }) => {
    const username = required('AA_USERNAME');
    const password = required('AA_API_PASSWORD');

    // ========== 1) LOGIN ==========
    const loginUrl = `${API_BASE}${LOGIN_PATH}`;

    const loginStart = Date.now();
    const loginResp = await request.post(loginUrl, {
      headers: { 'Content-Type': 'application/json' },
      data: {
        username,
        password,
        captcha: {}, // as per captured request
      },
    });
    const loginTime = Date.now() - loginStart;

    expect(loginResp.status(), 'login status').toBe(200);
    console.log('Login response time:', loginTime, 'ms');

    const loginBody = await loginResp.json();
    console.log('LOGIN BODY SAMPLE (adjust token logic if needed):', loginBody);

    // if backend returns a token in body – wire it here:
    const token =
      loginBody.token ||
      loginBody.idToken ||
      loginBody.authToken ||
      null;

    const authHeaders = token
      ? { Authorization: `Bearer ${token}` }
      : {}; // cookies from login will still be carried by request context

    // ========== 2) CHECK NAME AVAILABILITY ==========
    const liName = `Assignment_LI_${Date.now()}`;
    const checkUrl = `${API_BASE}${LI_CHECK_PATH}${encodeURIComponent(liName)}`;

    const checkStart = Date.now();
    const checkResp = await request.get(checkUrl, {
      headers: {
        ...authHeaders,
      },
    });
    const checkTime = Date.now() - checkStart;

    expect(checkResp.status(), 'check-availability status').toBe(200);
    console.log('Check availability response time:', checkTime, 'ms');

    const checkBody = await checkResp.json();
    console.log('CHECK BODY:', checkBody);

    // some APIs return true/false or similar – keep assertion generic
    // tweak this once you see exact shape:
    // expect(checkBody.available ?? checkBody.isValid ?? true).toBeTruthy();

    // ========== 3) CREATE LEARNING INSTANCE ==========
    const createUrl = `${API_BASE}${LI_CREATE_PATH}`;

    const liPayload = {
      ...basePayload,
      name: liName,
      // if you want, also update description or flags here
      description: 'Playwright API test learning instance',
    };

    const createStart = Date.now();
    const createResp = await request.post(createUrl, {
      headers: {
        'Content-Type': 'application/json',
        ...authHeaders,
      },
      data: liPayload,
    });
    const createTime = Date.now() - createStart;

    expect(
      [200, 201],
      'create LI should return 200 or 201',
    ).toContain(createResp.status());
    console.log('Create LI response time:', createTime, 'ms');

    const createBody = await createResp.json();
    console.log('CREATE BODY:', createBody);

    // basic schema checks
    expect(typeof createBody).toBe('object');
    expect(createBody).toHaveProperty('id');
    expect(createBody).toHaveProperty('name');
    expect(createBody).toHaveProperty('status');

    const liId = createBody.id;
    expect(createBody.name).toBe(liName);

    // optional – adapt based on actual value you see:
    // expect(createBody.status).toBe('NEW');

    // ========== 4) GET + VALIDATE ==========
    const getUrl = `${API_BASE}${LI_GET_PATH}${liId}`;

    const getStart = Date.now();
    const getResp = await request.get(getUrl, {
      headers: {
        ...authHeaders,
      },
    });
    const getTime = Date.now() - getStart;

    expect(getResp.status(), 'get LI status').toBe(200);
    console.log('Get LI response time:', getTime, 'ms');

    const getBody = await getResp.json();
    console.log('GET BODY:', getBody);

    // consistency checks
    expect(getBody.id).toBe(liId);
    expect(getBody.name).toBe(liName);

    // if status field present:
    // expect(getBody.status).toBe(createBody.status);

    // functional accuracy: a few sample field checks
    expect(getBody).toHaveProperty('locale');
    expect(getBody.locale).toBe(liPayload.locale);

    expect(Array.isArray(getBody.fields)).toBe(true);
    expect(getBody.fields.length).toBeGreaterThan(0);
  });
});
