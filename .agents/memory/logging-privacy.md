---
name: Logging privacy
description: Privacy boundary for application diagnostics and log verification
---
Application diagnostics must exclude tarot questions, situations, interpretations, payment credentials, signed cookies, API keys and personal identifiers. Prefer fixed events and request metadata over free-form error messages, stacks or payloads.

**Why:** The operator explicitly prioritized preventing sensitive information from entering logs. Free-form prose cannot reliably be made safe by matching field names or truncating strings.

**How to apply:** Keep route templates rather than customer-provided URL values, strip all queries, and use synthetic payloads for regression checks. Do not inspect real customer logs or delete historical logs without separate approval. Application changes cannot establish what the hosting platform or external providers retain.
