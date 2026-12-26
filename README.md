<div align="center">

<img src="public/images/mainLogo.png" alt="RAF-SP" width="96" />

<br/>
<br/>

[![Next.js](https://img.shields.io/badge/Next.js-16.0.10-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-6.19-2D3748?style=flat-square&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-14%2B-4169E1?style=flat-square&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![License](https://img.shields.io/badge/License-All_Rights_Reserved-lightgrey?style=flat-square)](#license)
[![GitHub stars](https://img.shields.io/github/stars/AliAbdullahpgr/raf-sp?style=flat-square&logo=github)](https://github.com/AliAbdullahpgr/raf-sp/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/AliAbdullahpgr/raf-sp?style=flat-square&logo=github)](https://github.com/AliAbdullahpgr/raf-sp/network/members)
[![Last commit](https://img.shields.io/github/last-commit/AliAbdullahpgr/raf-sp?style=flat-square)](https://github.com/AliAbdullahpgr/raf-sp/commits/main)

<br/>

**Regional Agriculture Facilities — South Punjab**

Asset, inventory, and resource-request records for agriculture departments and research institutes in South Punjab.

<br/>

[Live deployment](https://raf-sp-six.vercel.app)

<br/>

[Overview](#overview) &nbsp;•&nbsp; [Screenshots](#screenshots) &nbsp;•&nbsp; [Features](#features) &nbsp;•&nbsp; [Requirements](#requirements) &nbsp;•&nbsp; [Quick Start](#quick-start) &nbsp;•&nbsp; [Repository Layout](#repository-layout)

</div>

---

## Overview

RAF-SP is a Next.js platform for recording equipment, land, buildings, laboratories, machinery, and staffing across agriculture departments in South Punjab. Each department keeps its own inventory. Provincial administrators review the combined picture. Department heads can request to borrow transferable resources from one another.

The public site introduces the participating institutes and opens department pages with live inventory. Signed-in users reach role-specific dashboards for asset management, resource requests, and administration.

**Production:** [https://raf-sp-six.vercel.app](https://raf-sp-six.vercel.app)

## Screenshots

Captured from a local run of this repository after seeding department data and signing in with a local demo account.

| Landing page | Mango Research Institute |
| --- | --- |
| ![RAF-SP landing page](docs/screenshots/01-landing.png) | ![Public MRI department page](docs/screenshots/02-mri-public.png) |
| Sign in | MRI department dashboard |
| ![RAF-SP login screen](docs/screenshots/04-login.png) | ![MRI department asset dashboard](docs/screenshots/05-mri-dashboard.png) |
| Resource requests | Super admin overview |
| ![Department resource requests](docs/screenshots/06-requests.png) | ![Super admin command center](docs/screenshots/07-super-admin.png) |

## Features

### Public site

- Landing page with department cards, about copy, and links to login and signup
- Public department pages such as `/departments/mri` that load inventory from PostgreSQL
- GreenMetric evidence pages for campus energy and ICT (`/departments/ec3-greenmetric`, `/departments/ec5-greenmetric`, `/departments/gd6-wifi-ict`)
- Visitor counter stored in the database

### Authentication and roles

- Email and password sign-in with NextAuth v5 credentials and JWT sessions
- Signup creates a `DEPT_HEAD` account tied to a department
- Roles in `prisma/schema.prisma`: `SUPER_ADMIN`, `ADMIN`, and `DEPT_HEAD`
- Middleware sends unauthenticated dashboard visitors to `/login` and routes each role to its home dashboard

### Department dashboards

- Dedicated dashboards for MRI, AMRI, CRI, RARI, floriculture, soil and water, pesticide QC, RAEDC, MNSUAM, agricultural engineering, agricultural extension, agronomy, entomology, food science, and adaptive research
- Asset tables with status filters, create/edit forms, and delete actions
- Status values: `AVAILABLE`, `IN_USE`, `NEEDS_REPAIR`, `DISCARDED`

### Resource requests

- Department heads can request transferable resources from another department
- Incoming, outgoing, borrowed, and lent lists with approve, reject, borrow, and return flows
- Transfer rules in `lib/resource-transfer-policy.ts` block permanently excluded resource types
- Daily cron route `/api/cron/check-borrow-expiry` marks overdue borrows when `CRON_SECRET` is set

### Administration

- Super admin overview with department, user, resource, and request totals
- Admin screens for departments and users
- Profile settings and password change
- Optional image upload to Supabase Storage through `/api/upload`

### Data and operations

- Prisma schema and SQL migrations under `prisma/`
- Department seed scripts under `scripts/seed-*.ts`
- CSV and PDF helpers in `lib/file-parser.ts` and bulk import UI for equipment
- Optional Resend email when `EMAIL_ENABLED=true`

## Requirements

| Requirement | Notes |
| --- | --- |
| Node.js | 18 or newer. This repo was built locally with Node.js 22. |
| npm | 9 or newer. `package-lock.json` is the install lockfile used by Vercel. |
| PostgreSQL | 14 or newer. Local development and production both use `DATABASE_URL`. |
| Git | To clone the repository. |

### Environment variables

Copy [`.env.example`](.env.example) to `.env.local`. Never commit real secrets.

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Yes | PostgreSQL connection string used by Prisma and `pg` |
| `DIRECT_URL` | Yes | Direct PostgreSQL URL required by `prisma/schema.prisma` |
| `AUTH_SECRET` | Yes | NextAuth signing secret. Generate with `openssl rand -base64 32` |
| `AUTH_URL` | Yes locally | App URL, for example `http://localhost:3000` |
| `NEXTAUTH_URL` | Recommended | Same local URL; kept for NextAuth compatibility |
| `NEXT_PUBLIC_APP_URL` | Recommended | Public URL used in notification emails |
| `NEXT_PUBLIC_SUPABASE_URL` | For uploads | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | For uploads | Supabase anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | For uploads | Server-side Supabase key. Keep it private |
| `RESEND_API_KEY` | Optional | Resend API key for notification email |
| `EMAIL_FROM` | Optional | From address. Defaults to `RAF-SP <onboarding@resend.dev>` |
| `EMAIL_ENABLED` | Optional | Set to `true` to send email |
| `CRON_SECRET` | Production | Bearer token for `/api/cron/*` |
| `SUPER_ADMIN_PASSWORD` | Seed only | Password for `scripts/seed-super-admin.ts` |
| `SEED_PASSWORD` | Seed only | Password for `scripts/departmentLogins/*` |
| `BACKUP_BATCH_SIZE` | Optional | Batch size for `scripts/backup-db.js` |

Supabase Storage setup is documented in [`SUPABASE_SETUP.md`](SUPABASE_SETUP.md).

## Quick Start

### 1. Clone and install

```bash
git clone https://github.com/AliAbdullahpgr/raf-sp.git
cd raf-sp
npm install
```

`npm install` runs `prisma generate` through the `postinstall` script.

### 2. Configure environment

```bash
cp .env.example .env.local
```

Edit `.env.local` with a local PostgreSQL URL, a generated `AUTH_SECRET`, and `AUTH_URL=http://localhost:3000`. For seed scripts that call `dotenv/config`, also copy the same values to `.env`.

### 3. Create the schema

```bash
npx prisma generate
npx prisma db push
```

To apply the committed migrations instead:

```bash
npx prisma migrate deploy
```

### 4. Seed department data

`npm run seed` loads the department rows in `scripts/seed-departments.js`. Department dashboards expect the fixed IDs created by the TypeScript seeders, for example:

```bash
npx ts-node -r dotenv/config scripts/seed-mri.ts
npx ts-node -r dotenv/config scripts/seed-amri.ts
npx ts-node -r dotenv/config scripts/seed-cri.ts
npx ts-node -r dotenv/config scripts/seed-rari.ts
npx ts-node -r dotenv/config scripts/seed-food-science.ts
```

Other department seeders live beside those files as `scripts/seed-*.ts`.

### 5. Create accounts

```bash
SUPER_ADMIN_PASSWORD='choose-a-strong-password' npx ts-node -r dotenv/config scripts/seed-super-admin.ts
```

That script creates `superadmin@raf-sp.gov.pk` with role `SUPER_ADMIN`. You can also open `/signup`, choose a seeded department, and create a `DEPT_HEAD` account.

Department login helpers live in `scripts/departmentLogins/` and read `SEED_PASSWORD`.

### 6. Run the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Other verified commands

```bash
npm run build      # prisma generate && next build
npm run start      # serve the production build
npm test           # vitest --run
npm run seed       # seed department rows from scripts/seed-departments.js
npm run seed:ento  # seed entomology inventory
npm run audit:duplicates
```

## Repository Layout

```text
raf-sp/
├── actions/                 Server actions for auth, assets, requests, and admin
├── app/
│   ├── (auth)/              Login and signup pages
│   ├── api/                 Auth, department, upload, visitor, and cron routes
│   ├── dashboard/           Role-specific dashboards and request screens
│   ├── department/          Alternate department profile route
│   ├── departments/         Public department and GreenMetric pages
│   ├── layout.tsx
│   └── page.tsx             Public landing page
├── components/
│   ├── departments/         Public department page components
│   ├── landing/             Landing page sections
│   ├── resource-requests/   Borrow and request UI
│   └── ui/                  Shared interface primitives
├── docs/screenshots/        README screenshots from a local run
├── hooks/                   Client data hooks
├── lib/                     Prisma, email, parsing, and transfer policy
├── prisma/                  Schema and migrations
├── public/                  Logos and department images
├── scripts/                 Seed, backup, and maintenance scripts
├── test/setup.ts            Vitest setup
├── types/                   Shared TypeScript types
├── .env.example             Placeholder environment variables
├── auth.ts                  NextAuth credentials provider
├── middleware.ts            Dashboard route protection
├── package.json
└── SUPABASE_SETUP.md        Storage bucket setup
```

## Core Components

- `app/page.tsx` — public landing page
- `app/(auth)/login/page.tsx` and `app/(auth)/signup/page.tsx` — account access
- `middleware.ts` — dashboard authentication and role redirects
- `auth.ts` — credentials login against the `User` table
- `prisma/schema.prisma` — departments, users, department inventories, requests, and page views
- `app/dashboard/mri/page.tsx` — example department inventory dashboard
- `app/dashboard/requests/page.tsx` — inter-department resource requests
- `app/dashboard/super-admin/page.tsx` — provincial overview
- `lib/resource-transfer-policy.ts` — which resource types can be borrowed
- `scripts/seed-super-admin.ts` — creates the super admin from `SUPER_ADMIN_PASSWORD`

## Documentation

- Live site: [https://raf-sp-six.vercel.app](https://raf-sp-six.vercel.app)
- Storage setup: [`SUPABASE_SETUP.md`](SUPABASE_SETUP.md)
- Data model: [`prisma/schema.prisma`](prisma/schema.prisma)
- Environment template: [`.env.example`](.env.example)

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a branch from `main`.
3. Keep commits focused and describe the change clearly.
4. Open a pull request against `main`.

Please do not commit `.env`, `.env.local`, database dumps, or real passwords.

## License

This software is developed for the Agriculture Department of the Government of Punjab, Pakistan. All rights reserved.

## Acknowledgments

- Agriculture Department, Government of Punjab
- Muhammad Nawaz Shareef University of Agriculture, Multan
- Participating research institutes, laboratories, and university faculties

---

<div align="center">

**RAF-SP — Regional Agriculture Facilities, South Punjab**

</div>
