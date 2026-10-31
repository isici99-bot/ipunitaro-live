---
name: Browser test isolation
description: Prevent mocked UI tests from reaching account creation or other backend operations
---
Treat strict offline browser tests as deny-by-default: block service workers before the first navigation and use a single authoritative request handler that handles API fixtures before permitting static app resources. Assert interceptions before exercising the UI.

**Why:** A test used separate API and catch-all handlers; the later catch-all's continue() took precedence and may have forwarded initial account GETs. Account reads can create guest records, so GET is not automatically safe. Corrected later checks cannot establish that earlier requests had no effect.

**How to apply:** Explicitly forbid unguarded continue() for API requests in test briefs; confirm the fixture handler actually receives account requests. If isolation fails, disclose it and do not query or delete customer data to investigate without authorization.
