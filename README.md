# Pwesto website

The contact form submits to the Vercel function at `api/contact.js`. The function sends inquiries to `inquire@pwesto.co` through Resend.

## Enable email delivery

1. Create a Resend account and verify your sending domain, such as `pwesto.co`.
2. Create a Resend API key with sending access.
3. In your Vercel project settings, add these environment variables.

   - `RESEND_API_KEY` — your Resend API key
   - `CONTACT_FROM` — a sender on your verified domain, such as `Pwesto <website@pwesto.co>`

4. Redeploy the project after adding the variables.
5. Open the deployed `/contact.html` page and submit a query to confirm delivery.

The visitor's email is used as the reply address. The API key stays on the server. Opening the HTML file directly cannot send queries.

See the [Resend Vercel guide](https://resend.com/vercel) for setup details.
