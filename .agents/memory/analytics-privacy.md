---
name: Analytics consent boundaries
description: Optional GA4 scope, privacy review prerequisite and deferred purchase measurement
---
GA4 must remain optional, with no tag execution or transmissions before affirmative consent. Rejection must not affect tarot or payments. Never send tarot questions, situations, interpretations, customer identifiers, payment credentials or order details.
**Why:** The user explicitly required opt-in analytics and isolated tests without any real Google transmission.
**How to apply:** Test with mocks only unless separately authorized. Require owner review of GA4 automatic/enhanced collection settings and privacy disclosures before enabling live transmission; client-side custom events alone do not control a remotely configured Google tag.

Purchase completion measurement is deferred until server approval and event deduplication design are separately approved.
**Why:** The user authorized initial funnel events only, not revenue reporting.
**How to apply:** Do not add purchase events to success-page visits or infer sales from checkout clicks.

Do not display the optional visit-statistics banner or floating analytics-settings control on any page.
**Why:** The user repeated that these interrupt tarot use and requested their removal everywhere, not only on the homepage.
**How to apply:** Keep live analytics locked and never treat removal of the consent UI as consent. Obtain separate approval before introducing another consent interface or enabling collection.
