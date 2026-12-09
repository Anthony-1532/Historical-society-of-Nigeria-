# Historical Society of Nigeria — Website

Next.js App Router website with PostgreSQL and payment integration foundations.

## Stack

- Next.js 14
- PostgreSQL (Supabase recommended)
- Drizzle ORM
- Paystack hosted checkout and server-side verification
- Brevo transactional email

## Local development

\`\`\`bash
cp .env.example .env.local
npm install
npm run db:generate
npm run db:migrate
npm run dev
\`\`\`

Set \`DATABASE_URL\` to the Supabase pooled connection and \`DIRECT_URL\` to the direct connection used by Drizzle migrations. Never commit environment files.

## Database setup

1. Create a Supabase project under the Society's authorised account.
2. Save its database password securely.
3. Configure pooled and direct connection strings.
4. Run \`npm run db:generate\` after schema changes and \`npm run db:migrate\` to apply migrations.

This repository contains the database schema and application integration. It does not provision third-party accounts or store their credentials.

## Administration API

Administrative endpoints require the server-only `HSN_ADMIN_API_KEY` bearer token. Use this only from a trusted administrative environment; never place it in browser code. Available endpoints include creating membership categories and initial fee versions, approving membership applications for payment, creating events and ticket types, and configuring donation presets. A full authenticated admin dashboard and role-based user management are still required before launch.

## Payment flows

1. Create a membership application: \`POST /api/membership/applications\`.
2. Create event registration: \`POST /api/events/:id/register\`.
3. Create a donation: \`POST /api/donations\`.
4. For paid items, initialize checkout: \`POST /api/payments/initialize\` with \`paymentId\` and the payer email.
5. Redirect to the returned Paystack \`authorizationUrl\`.
6. Verify after redirect using \`POST /api/payments/verify\` with the reference.

Configure Paystack's webhook URL as \`https://YOUR_DOMAIN/api/webhooks/paystack\` and enable \`charge.success\`. The webhook signature is verified and payment amount/currency/reference are checked before fulfilment. Browser redirects are never trusted as proof of payment.

All amounts are integer kobo. Membership applications snapshot the active fee version. Free event tickets are confirmed without contacting Paystack.

## Remaining production requirements

- Create and configure Supabase and Paystack accounts under the Society's control.
- Add authenticated admin UI and role-based permissions before exposing administrative operations.
- Implement administrator routes for fee/category/event management and capacity-safe ticket reservations.
- Add and test the Brevo outbox worker and delivery retries.
- Add reconciliation, refunds and integration tests.
- Configure backups, monitoring, privacy notice and data-retention policy.
- Validate all membership rules, fees, event terms and receipts with the Society.

Do not accept live payments until sandbox and production acceptance tests pass. Never commit secrets.
