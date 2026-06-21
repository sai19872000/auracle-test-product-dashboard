# test-templates

Verification fixture for the generic `compose_product` handler. Intentionally minimal: plain HTML, vanilla JS, no framework, no `window.MOCK`. Two `fetch()` calls expose distinct API shapes (`GET /api/overview` → KPI object, `GET /api/items` → list object) so the generic backend-inference logic can be exercised without cockpit's mock-data pattern.

Touched by the Auracle Jules adapter (verification run).
