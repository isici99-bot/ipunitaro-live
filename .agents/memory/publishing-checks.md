---
name: Publishing checks
description: Reproducing installation failures safely before publishing
---
Check a fresh install with peer checks enabled in a temporary directory containing only the package manifest and lockfile.
**Why:** A successful local build with existing modules masked both incompatible React peers and registry policy blocks on downloads in this project.
**How to apply:** Keep package policy enabled and test the build after resolving install failures. Do not run the production server against customer data to check compilation.
