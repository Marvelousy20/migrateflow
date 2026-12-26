# Gberaflow handover

Public pages use Gberaflow as the only brand name. The published contact email is admin@gberaflow.com. Canonical URLs use https://www.gberaflow.com.

## Contact delivery

- The contact form posts to `/api/contact`.
- Delivery uses the Resend SDK and the published `contact-enquiry` template when `RESEND_API_KEY` is set.
- `CONTACT_FROM_EMAIL` must be a verified sender. `CONTACT_TO_EMAIL` defaults to admin@gberaflow.com.
- Success is shown only after Resend accepts the message and returns an id.
- If the key is missing, the form reports that delivery is not configured. It does not claim the enquiry was sent.
- Spam protection uses a honeypot, a minimum fill time, server-side validation and rate limiting.

## AI mapping

- `/api/mapping` generates structured field-mapping suggestions on the server.
- Configure `AI_GATEWAY_API_KEY` or `OPENAI_API_KEY`. `AI_MAPPING_MODEL` defaults to `google/gemini-3.8-flash`.
- The workspace sends source headers, destination fields and a small sample of row values.
- Suggestions remain reviewable. Users must approve mappings before validation and export.
- Deterministic validation still checks required fields, duplicates and date formats.
- If AI is not configured, the API returns an error. Manual mapping remains available. Results are not fabricated.

## Workspace boundaries

- Project metadata and integration drafts stay in browser local storage.
- CSV record contents stay in memory for the current session.
- Mapped CSV exports and validation reports are preparation outputs. They are not a completed destination migration.
- Direct destination connectors are not implemented. Unsupported routes use the enquiry workflow.
- No API keys are exposed in frontend code. The workspace does not request system passwords or database credentials.

## Commercial and legal

- Published prices are the commercial rates specified for this site. Final cost depends on volume, complexity, systems and verification.
- Checkout is not implemented. Engagements start with a quote enquiry.
- Privacy and Terms describe the current contact, AI mapping and workspace behaviour.
- No legal entity, governing law, security certification or regulatory claim has been invented.
- Legal review is still required before commercial launch.
