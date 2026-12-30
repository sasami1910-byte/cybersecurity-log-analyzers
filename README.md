# Log Analyzer
A browser-based tool that detects attacks in SSH and web server logs. Capstone project, Module 06.

## Features
- Brute force (5+ failed logins from one IP) and login after brute force
- SQL injection, XSS, path traversal and sensitive path probes

## Security architecture
```mermaid
flowchart LR
  A[Log file or pasted text] --> B[Browser memory]
  B --> C[analyzer.js rules]
  C --> D[Alerts, rendered with textContent]
```
- No backend: logs are never uploaded.
- Log content is shown with `textContent`, so malicious log lines cannot run as code.
- GitHub Pages serves the site over HTTPS.

## Run
Open `index.html`, choose a log file and click **Analyze log**. The **Load sample** button works on the hosted site.

## Deploy
Upload these files to a GitHub repo, then Settings > Pages > Deploy from a branch > `main` / root.

## Limitations
Rule-based only, so attacks can be missed or wrongly flagged. Brute force counting has no time window. IPv4 only.

Use only on logs from systems you own or are authorized to test.

