# 🚀 Next.js + Supabase — API Key Dashboard demo (Full SaaS Module)

A **production-style API Key Management System** built with:

- **Next.js App Router (13+)**
- **Supabase** (Postgres + RLS Policies)
- **Tailwind CSS**
- **CRUD API Routes**
- **API Key Validation Flow**
- **Protected Pages**
- **Modal-based UI**
- **Copy / Mask API Keys**
- **Server-side Validation via Supabase**
- **Clean Architecture (lib + components + app structure)**

This project replicates the API-key systems used in **real SaaS platforms** such as Stripe, OpenAI, Vercel, etc.

---

## ✨ Features

### 🔑 API Key CRUD
- Create new API keys (manual or auto-generated)  
- Edit key name / type / usage  
- Delete keys  
- Copy to clipboard (with fallback)  
- Mask / unmask keys (`•••••-1234`)  

### 🔐 API Validation Flow
- Validate API key via **`POST /api/verify-key`**
- Redirect to `/protected` on success  
- Error toast on invalid key  
- Fully server-side Supabase validation  

### 📊 Dashboard UI
- Sidebar navigation  
- Usage progress circle  
- Modal-based Create / Edit UI  
- Responsive Tailwind design  
- Status bar + icons + layout wrapper  

---

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
