# Automated unit-test execution record

Execution command: `npm test` (Node.js built-in test runner)
Recorded run: 22 November 2026, working-copy verification

| Result | Count |
|---|---:|
| Tests executed | 11 |
| Passed | 11 |
| Failed | 0 |
| Skipped | 0 |

Covered: valid craving, valid budget, omitted budget, dietary preference, empty request, too-short request, overlength request, negative budget, valid JSON parsing, fenced/malformed JSON parsing, and final-prompt guardrail/schema presence.

Scope limitation: these are backend unit tests. They do not call the live Gemini service, connect to MongoDB, exercise the browser UI, or verify Razorpay. Record those separately after configuration.
