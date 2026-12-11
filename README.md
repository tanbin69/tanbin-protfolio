# Portfolio — Tanbin Ahamed Bhuyan

Modern, dark-themed developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Lucide React**, and **Framer Motion** using the **Blue Eclipse** color palette (`#0F0E47`, `#272757`, `#505081`, `#8686AC`).

## Running Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Adding the Hackathon Achievement Certificate

Place your BAIUST CSE Fest 2025 Hackathon certificate image in `public/images/` using any of these filenames:

- `public/images/hackathon-certificate.jpg` (or `.jpeg`, `.png`, `.webp`)

The Achievements section automatically detects the file and renders an interactive certificate preview with full-screen lightbox support.

## Contact Form Delivery Setup

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` to your form endpoint (such as Formspree):

```env
NEXT_PUBLIC_CONTACT_FORM_ENDPOINT=https://formspree.io/f/your-form-id
```

Without an endpoint configured, the form clearly displays configuration instructions and provides a direct **Open in Email Client** fallback to `tanbinahamed226@gmail.com`.


# live link - tanbin-protfolio.vercel.app
