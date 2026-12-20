# MigrateFlow — Product and frontend implementation prompt

Act as a senior SaaS product engineer. Build the frontend of a global AI-powered business software migration and integration platform. Use MigrateFlow as a configurable working brand. Read the supplied business blueprint and companion design prompt. Preserve the distinction between the intended commercial product and the functionality actually implemented in this frontend.

## Product purpose
Businesses should be able to change software without rebuilding years of operational records. MigrateFlow is designed to analyse source data, map it to destination schemas, identify inconsistencies, prepare records, execute approved transfers through supported connectors and verify results. It also provides a path to ongoing authorized synchronization. It is not an Excel converter, generic chatbot, software directory or replacement ERP.

Serve SMEs, e-commerce operators, manufacturers, enterprises, implementation agencies and SaaS onboarding teams worldwide. Support international terminology, dates, currencies and time zones; do not assume Nigerian customers or USD-denominated source records.

## Marketing website
Build complete routes: /, /how-it-works, /migrations, /integrations, /solutions, /pricing, /about, /contact, /privacy, /terms, /workspace. Use a concise navigation with Product, Integrations, Solutions, Pricing and a primary Start a migration CTA. All links must resolve. Use a shared footer with Product, Company and Legal links. No invented social accounts.

Homepage hero: **Change your software. Keep your business moving.**
Supporting copy: Move business data between software platforms, automate complex migrations and keep your systems connected with AI-powered data intelligence.
Use a meaningful source-to-destination visual, not an invented successful migration or fake dashboard metrics. Explain migration and ongoing integration as distinct offerings. Show the types of records that matter: customers, products, orders, invoices, inventory, suppliers and relationships. Include the workflow, business use cases, trust principles, FAQs and final CTA. Avoid repeating the same content on every page.

### How it works — customer-facing copy
1. **Choose your source and destination.** Tell us which systems you want to move between and the records you need to carry over.
2. **Let AI understand your data.** AI examines record structures, relationships, inconsistencies and missing information to prepare a migration plan.
3. **Prepare for a clean transfer.** Review proposed field mappings, duplicate candidates and corrections before approving transformations.
4. **Migrate with control.** A test migration and validation checks help establish readiness before approved records are transferred through supported integrations.
5. **Verify every critical record.** Compare source and destination records, investigate exceptions and review a migration completion report.
Present this as the intended product workflow, not as evidence of currently connected systems. Do not replace the AI story with manual CSV instructions. Never guarantee zero downtime or lossless migration.

### Migration and integration pages
Explain CRM, e-commerce, accounting, ERP and inventory, legacy databases and file exports. The blueprint gives QuickBooks to Xero, Salesforce to HubSpot, WooCommerce to Shopify and Odoo to SAP as possible routes; these are examples of migration needs, not live integrations. Label examples collectively and do not show connected badges, vendor partnerships or unsupported availability. Start with spreadsheet-to-CRM and catalogue migration planning. Include a route enquiry for other pairs. Explain ongoing integration separately: approved events, mapping, validation, synchronization, monitoring and exception review. Avoid suggesting that all systems or record types are supported.

## Workspace frontend
Create a clean project-oriented workspace with Overview, Migration projects, Data preparation, Validation, Integrations and Settings. Empty states should be purposeful, with a clear next action, not fake records or development commentary.
- New migration wizard: project name, source category, destination category, record types, estimated volume, optional CSV export and review. Save non-sensitive project metadata locally only when disclosed; keep actual record contents in memory for the session. Do not request API keys, passwords or database credentials.
- Data preparation: parse user-selected CSV locally with a reliable parser, handle quoted fields and malformed rows, show actual headers and counts. Allow explicit source-to-target field mapping against a user-provided target schema or template, required-field checks, exact duplicate candidates and date-format validation. Do not silently merge or invent records. Preserve source values; require approval of edits. Export mapped CSV and a local validation report. Prevent spreadsheet formula injection on exports.
- Review: show actual accepted/rejected/unmapped counts, warnings and source row references. Distinguish local validation from destination verification. Never label local checks as a completed migration.
- Integration planning: allow selection of systems, event, record type, direction and desired frequency as a draft. No live connection or sync controls that pretend to work. Offer a real enquiry path for execution.
- No simulated AI results, migration progress, authentication, payments, external transfers, webhooks or success notifications. Hide unsupported execution controls. Use an adapter/interface boundary for future server integration; no secrets in client code. No real customer data in fixtures or public screenshots.

## Commercial pages
Pricing: use centrally configurable proposed launch offers in USD: Starter migration from $149 (file-based, defined scope); Business migration from $499 (multiple record types, scoped assessment); Enterprise custom quote. Ongoing integration plans from $49/month, with scope and usage confirmed by quote. These are suggested commercial assumptions, not validated economics. Explain complexity, volume, supported route and verification requirements; no invented unlimited allowances or guaranteed completion dates. Use genuine quote/enquiry CTAs rather than checkout until services are operational. Explain white-label and SaaS onboarding packages as scoped enquiries. Include pricing FAQs and distinguish one-time fees from subscriptions.

About copy: “We believe changing business software should not mean losing the knowledge a company has built over years. MigrateFlow is designed to make data migration and system integration more understandable, controlled and reliable. Our approach combines intelligent data preparation with explicit approvals and verifiable outcomes.” Expand briefly on mission, approach and principles; do not invent staff, offices, founding dates, funding or customers.

Contact: full name, business email, company, enquiry type, source/destination (optional), message. Validate fields and accessible errors. Use a verified configured email or genuine delivery service; never show a success state without delivery confirmation. If configuration is absent, request it from the owner in the implementation report, not in public page copy. Do not publish a non-working contact form; use a verified contact channel or keep deployment gated until one exists.

Privacy: concise sections covering information provided, purposes, storage and retention, providers and sharing, security, rights and contact. No visible date unless required. Inspect actual hosting, analytics, browser storage and form delivery; describe only actual practices in plain English. Explain local record processing accurately. Do not claim certifications, encryption guarantees or nonexistent services. No internal variable names, missing-configuration notices or future implementation commentary. Obtain real operator/contact details and jurisdiction-specific disclosures before publishing.

Terms: concise authorized use, user responsibilities, data accuracy, AI review, supported scope, intellectual property, third parties, commercial terms where applicable, liability and contact. Do not invent governing law, refund rules or operator identity. Preserve meaningful limitations; no blanket guarantees. Obtain owner approval for legal and commercial decisions before paid launch.

## Implementation and acceptance
Use Next.js App Router, TypeScript, Tailwind and accessible reusable components, respecting existing project conventions. Centralize brand, pricing and contact config. Use semantic HTML, keyboard-accessible forms and dialogs, responsive tables, clear focus, reduced motion, meaningful errors and loading states only for real operations. Build metadata, Open Graph, custom SVG favicon and sitemap for public routes; exclude private workspace from indexing. No default framework assets. No dummy text, fake testimonials, customer logos, invented statistics, placeholder email addresses or public development notes. Test mobile, tablet and desktop, navigation, CSV parsing, validation and exports. Run lint, typecheck and production build. Report unresolved contact/legal configuration and backend boundaries privately to the owner. Do not claim completion of integrations that were not implemented.
