import test from "node:test";
import assert from "node:assert/strict";
import { login } from "./authService.js";

class MockStorage {
  constructor() {
    this.values = new Map();
  }

  getItem(key) {
    return this.values.get(key) ?? null;
  }

  setItem(key, value) {
    this.values.set(key, String(value));
  }

  removeItem(key) {
    this.values.delete(key);
  }
}

test("login sends the entered username as userid with ERP context headers", async () => {
  const originalFetch = globalThis.fetch;
  const originalLocalStorage = globalThis.localStorage;
  const originalSessionStorage = globalThis.sessionStorage;
  let request;

  globalThis.localStorage = new MockStorage();
  globalThis.sessionStorage = new MockStorage();
  globalThis.fetch = async (url, options) => {
    request = { url, options };
    return {
      ok: true,
      json: async () => ({
        success: true,
        data: {
          tokenType: "Bearer",
          accessToken: "test-token",
          userId: 7,
          username: "admin123",
          role: "SUPER_ADMIN",
        },
      }),
    };
  };

  try {
    await login("admin123", "password", false);

    assert.equal(request.options.headers.Accept, "*/*");
    assert.equal(request.options.headers.userid, "admin123");
    assert.equal(request.options.headers.collegeid, "amsadmin_db");
    assert.equal(request.options.headers.zoneid, "Asia/Kolkata");
    assert.equal(request.options.headers.Authorization, undefined);
  } finally {
    globalThis.fetch = originalFetch;
    if (originalLocalStorage === undefined) delete globalThis.localStorage;
    else globalThis.localStorage = originalLocalStorage;
    if (originalSessionStorage === undefined) delete globalThis.sessionStorage;
    else globalThis.sessionStorage = originalSessionStorage;
  }
});
