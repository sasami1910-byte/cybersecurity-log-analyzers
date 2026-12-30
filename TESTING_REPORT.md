# Testing report
**Method:** `analyze()` run in Node.js on `sample.log` (made-up data, documentation IP ranges). 14 lines, 7 failed logins, 6 alerts.

| Test | Line | Expected | Result |
|---|---|---|---|
| 5 failed logins from 203.0.113.5 | 5 | Brute force | Pass |
| Success after brute force | 7 | Critical alert | Pass |
| 1 failed login, then success (normal user) | 8-9 | No alert | Pass |
| Normal page request | 10 | No alert | Pass |
| SQL injection | 11 | Alert | Pass |
| Cross-site scripting | 12 | Alert | Pass |
| Path traversal | 13 | Alert | Pass |
| /.env probe | 14 | Medium alert | Pass |

**Manual browser checks (fill after deploying):** file upload, Load sample button, mobile screen.
