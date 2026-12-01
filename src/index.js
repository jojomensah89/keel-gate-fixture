const VERSION = "v2";

export default {
  async fetch(_request, env) {
    // Reports only whether the secret is bound, never its value.
    const secretBound = typeof env.GATE_TEST_SECRET === "string" && env.GATE_TEST_SECRET.length > 0;
    return new Response(`keel-gate-fixture ${VERSION}\nsecret bound: ${secretBound}\n`, {
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  },
};
