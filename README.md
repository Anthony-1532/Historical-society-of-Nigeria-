# Historical Society of Nigeria — Website Remake

A responsive Next.js App Router website with an editorial academic design.

## Local development

```bash
npm install
npm run dev
```

## Enquiry delivery

Configure these server-only environment variables in Vercel:

- `RESEND_API_KEY`
- `ENQUIRY_TO_EMAIL`
- `ENQUIRY_FROM_EMAIL` (optional; use a verified sender)

The enquiry API validates submissions and sends them through Resend. Without credentials, it returns a clear configuration error rather than pretending to store or deliver enquiries.

## Before production

- Verify official history, current officers, constitution, membership categories and dues with HSN.
- Replace illustrative photographs with Society-owned or licensed images.
- Add a verified publications catalogue, event calendar and official contact details.
- Configure and test enquiry delivery.
- Add an approved privacy notice and data-retention policy.

The original site could not be reliably crawled during this build. No current officers, event dates, fees or publication titles have been invented.
