import test from "node:test";
import assert from "node:assert/strict";

const origin = process.env.TEST_ORIGIN || "http://127.0.0.1:3000";

// No browser JavaScript runs here. These cards must arrive in the HTML.
async function results(query) {
  const response = await fetch(origin + "/?" + new URLSearchParams(query));
  assert.equal(response.status, 200);
  const html = await response.text();
  return [
    ...html.matchAll(
      /<article class="card property">[\s\S]*?<h3>([^<]+)<\/h3>/g,
    ),
  ].map((match) => match[1]);
}

test("The default homepage includes all four listings", async () => {
  assert.equal((await results({})).length, 4);
});
test("City and bedroom searches use URL parameters", async () => {
  assert.deepEqual(await results({ q: "noida" }), ["Ace The Nest Noida"]);
  assert.deepEqual(await results({ q: "2BHK in Gurugram", mode: "AI" }), [
    "M3M Capital Gurgaon",
  ]);
});
test("Filters can narrow or reorder results", async () => {
  assert.deepEqual(await results({ filter: "Luxury" }), ["Samsara Vilasa 2.0"]);
  assert.equal(
    (await results({ filter: "Highest ROI" }))[0],
    "M3M Capital Gurgaon",
  );
});
test("Missing inventory has an explicit empty state", async () => {
  const response = await fetch(origin + "/?mode=Rent");
  assert.equal(response.status, 200);
  assert.match(
    await response.text(),
    /No matching projects in this collection/,
  );
});
