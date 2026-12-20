import assert from "node:assert/strict";
import test from "node:test";
import { changes, fingerprint, submit } from "./indexnow.mjs";

const home = "https://www.aabidev.site/";
const html = `<link rel="canonical" href="${home}"><title>Home</title>
  <meta name="description" content="About"><main>Welcome</main>
  <a href="/services">Services</a><script>build123</script>`;

test("skips baseline and unchanged pages, reports additions, updates and deletions", () => {
  const before = { [home]: "a", [home + "old"]: "b", [home + "about"]: "c" };
  const after = { [home]: "d", [home + "new"]: "b", [home + "about"]: "c" };
  assert.deepEqual(changes(undefined, before), []);
  assert.deepEqual(changes(before, after), [home, home + "new", home + "old"]);
  assert.throws(() => changes({ "https://other.example/": "a" }, after));
});

test("ignores bundle churn but detects copy, SEO and link changes", () => {
  const original = fingerprint(html, home);
  assert.equal(fingerprint(html.replace("build123", "build456"), home), original);
  for (const value of ["Home", "Welcome", "About", "/services"]) {
    assert.notEqual(fingerprint(html.replace(value, "changed"), home), original);
  }
  assert.throws(() => fingerprint(html, home + "wrong"));
  assert.throws(() => fingerprint(html + '<meta name="robots" content="noindex">', home));
});

test("uses the custom key URL and fails on rejected submissions", async t => {
  const request = t.mock.method(globalThis, "fetch", async () => ({ status: 202 }));
  await submit("test-key", []);
  assert.equal(request.mock.callCount(), 0);
  await submit("test-key", [home]);
  const [url, options] = request.mock.calls[0].arguments;
  assert.equal(url, "https://api.indexnow.org/indexnow");
  assert.deepEqual(JSON.parse(options.body), {
    host: "www.aabidev.site", key: "test-key", keyLocation: home + "bingindexnowkey.txt", urlList: [home],
  });
  request.mock.mockImplementation(async () => ({ status: 403 }));
  await assert.rejects(submit("test-key", [home]), /403/);
});
