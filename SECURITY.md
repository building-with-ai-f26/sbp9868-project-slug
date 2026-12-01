# CyberEye security review · Build 3

**Beginner lane. AI app with no database.** The Python service sends submitted text to OpenRouter. Screenshots are processed in the browser. CyberEye has no accounts, database, server-side uploads, or storage buckets. Database isolation, backup and bucket tests do not apply.

| Check | Evidence and status |
| --- | --- |
| Credentials | Reviewed current tracked text files including frontend assets and the SVG. The example environment file contained a recognizable placeholder. Removed its key-like prefix. No credential value was identified in this review. The live scan found none of the six assigned prefixes in the product page, app page, OCR loader, Tesseract bundle, or PostHog bootstrap. |
| Analysis limits | Previously every accepted request could reach OpenRouter. Now the server allows five analysis attempts per visitor over ten minutes and 24 total per process in the same window. Local handler test sends 30 requests with an empty JSON object: five validation errors followed by 25 HTTP 429 responses, with no provider calls. The [production test](https://github.com/building-with-ai-f26/sbp9868-project-slug/actions/runs/45075418946) sent the same 30 requests. Requests 1–5 returned 400, requests 6–30 returned 429, and the final response specified Retry-After 600 seconds. [Screenshot](docs/images/CyberEye-live-429.png). |
| Limiter scope | Single instance. Uses the peer address locally and the CDN visitor address on Render, with peer fallback. Verify identification on the deployed service. Shared networks can share a quota and restarts reset counters. |
| Input and output | Existing tests cover message length, instruction separation, malformed provider output and upstream errors. Browser code renders model text as text nodes. The app does not fetch links from submissions. |
| Analytics | Input masking was configured. Generated findings could repeat message content in replay. Blocked the findings panel and OCR status in replay and excluded them from autocapture. PostHog recorded OCR and analysis events and a replay for the synthetic production session. Visual inspection of masking is pending. |
| Dependencies | Python backend uses the standard library. Browser loads Tesseract.js 7.0.0 and PostHog externally. Added npm audit for the OCR package and dependency tree in Actions. Local registry lookup was blocked. [GitHub Actions run 45074286918](https://github.com/building-with-ai-f26/sbp9868-project-slug/actions/runs/45074286918) passed the OCR audit at the high-severity threshold, backend tests, and JavaScript syntax check. The externally served PostHog script is outside npm audit coverage. |
| Spending | Blueprint selects the free model router. On November 22, 2026, the owner confirmed saving a $1 monthly OpenRouter workspace budget. |
| Production safeguards | AGENTS.md requires owner approval for destructive operations, credentials, permissions and spend. |

## Production verification

On November 22, 2026, the [Render app](https://cybereye-sbp9868.onrender.com) returned an AI assessment for a synthetic payment-verification message. In a 390 × 844 browser viewport, OCR extracted “MEET AT NOON” from a synthetic screenshot and the app returned a second assessment. Both displayed an inference cost of $0.000000. The test used browser phone emulation. A classmate’s physical-phone check and visual replay masking review remain open.

The limiter test used empty JSON to exercise validation and throttling without using model credits. The linked screenshot is a browser capture of the live-test report generated from the recorded HTTP responses.

## Coding-agent review update · December 1, 2026

Reviewed the current analysis handler, browser rendering, OCR flow, and analytics settings in source. Cross-checked the production findings against the November 22 test and PostHog records.

- **Provider and input handling.** The assistant accepts text through the same-origin analysis route. The handler bounds the request body and message length, and sends validated text to a fixed HTTPS OpenRouter endpoint. The provider credential stays in the server environment. Browser-side OCR supplies editable text, and the user chooses when to submit it.
- **Untrusted model output.** The server validates model response fields. The browser inserts generated findings and advice as text. Analysis remains advisory because the model can give incorrect verification advice, as the [Build 4 evaluation](docs/build-4-evaluation.html) documents.
- **Production analytics.** PostHog captured two completed analyses and a completed OCR workflow from the Render hostname during the original November 22 test. The [Build 3 product log](https://building-with-ai-f26.github.io/sbp9868-project-slug/#build-3) records the event times. A visual replay review is still needed to confirm that pasted text, OCR output, and generated findings stay hidden.
- **Remaining verification.** The recorded abuse-control test covers one visitor on one Render instance. The existing audit documents the shared-network and restart limitations. The assigned physical-phone check remains open.
