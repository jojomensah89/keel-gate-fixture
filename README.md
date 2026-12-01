# keel-gate-fixture

A minimal Cloudflare Worker used to run Keel's live gate (deploy, update, secret rotation, rollback, uninstall). `/` returns the version and whether `GATE_TEST_SECRET` is bound, never its value.
