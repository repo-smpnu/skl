# CLAUDE.md — SKL System SMP NU Assalafie

## Project Overview

* Name: SKL System SMP NU Assalafie
* Description: A modern web-based graduation certificate (SKL) system for 9th grade students of SMP NU Assalafie.
* Goal: Allow students and parents to check graduation results and automatically generate/download official graduation certificates in PDF format.
* Target Users:

  * Students
  * Parents
  * School Administrators
* Version: v1.0.0
* Status: Active Development

This project uses the same Supabase database as the existing school grading system:

https://rekap-nilai.smpnuassalafie.sch.id

The system must be fast, responsive, secure, and optimized for high traffic during graduation announcements.

---

# Tech Stack

* Language: JavaScript
* Framework: Next.js App Router
* Styling: Tailwind CSS
* UI Library: shadcn/ui
* Animation: Framer Motion
* Icons: Lucide React
* Database: Supabase PostgreSQL
* Auth: Supabase Auth
* PDF Generator: Puppeteer
* QR Generator: qrcode
* Deployment: Vercel
* Package Manager: npm

DO NOT use TypeScript.

---

# Commands

## Development

npm run dev

## Build

npm run build

## Production

npm run start

## Lint

npm run lint

## Database

npm run db:migrate

---

# Project Structure

Architecture: feature-based modular architecture

/app
/(public)
/(admin)
/api
/verify

/components
/ui
/layout
/glass
/forms
/cards
/pdf

/lib
/services
/utils
/hooks
/styles
/public

Rules:

* Reusable UI components go inside /components
* API logic goes inside /services
* Utility/helper functions go inside /utils
* PDF template logic goes inside /components/pdf
* Do not create new folders without confirmation

---

# Naming Conventions

## Files & Folders

* Components: PascalCase
* Non-components: camelCase
* Folders: kebab-case
* Pages: page.js
* Layouts: layout.js

Examples:

* StudentCard.js
* generatePdf.js
* graduation-result/

---

# Code Conventions

* Apply clean code principles
* Avoid duplicated logic
* Write readable and maintainable code
* Use modular architecture
* Use async/await instead of chained promises

## Imports Order

1. External libraries
2. Internal absolute imports
3. Relative imports
4. Assets/styles

## Error Handling

* Always use try-catch
* Never leave async functions without error handling
* Return informative API responses

---

# Component Rules

## Default Behavior

* Use Server Components by default
* Use "use client" only when necessary

Examples:

* form interaction
* animation
* browser API
* state management

## Component Structure

1. Imports
2. Hooks
3. Local functions
4. JSX return
5. Export

---

# Styling Rules

## Design Style

The entire project MUST follow:

* modern glassmorphism
* elegant minimal UI
* premium school branding
* smooth subtle animations
* mobile-first responsive design

## Theme Colors

Primary:

* Emerald Green
* Dark Green

Accent:

* Soft Gold

Background:

* Transparent glass blur
* Dark gradient
* Soft glowing effect

## Tailwind Rules

* Use utility-first Tailwind classes
* Use cn() helper for conditional classes
* Avoid inline styles
* Avoid !important

---

# UI/UX Rules

* Mobile-first approach
* Elegant spacing
* Rounded corners
* Glass cards with backdrop blur
* Smooth hover animations
* Accessible forms
* Fast loading experience

The website should feel premium, modern, and professional.

---

# Features

## Completed / Planned Features

* [x] Landing page
* [x] Student graduation search
* [x] Search by NISN
* [x] Search by registration number
* [x] Automatic SKL PDF generation
* [x] QR verification system
* [x] Admin dashboard
* [x] CSV/Excel import
* [x] Graduation status system
* [x] Verification page

---

# Graduation Search Rules

Students can search using:

* NISN
* Registration Number

DO NOT expose all student records.

Only query:

* exact nisn
* exact registration number

All searches must use indexed database queries.

---

# Database Rules

Use Supabase PostgreSQL.

## Main Table: students

Fields:

* id
* full_name
* nisn
* registration_number
* birth_place
* birth_date
* school_origin
* graduation_status
* created_at

Indexes:

* nisn
* registration_number

---

# PDF Rules

Generate PDF on server-side only.

DO NOT generate PDF in frontend.

Use official Indonesian graduation letter layout based on the uploaded PDF template.

The PDF design must include:

* official school header
* letter number
* student identity
* graduation statement
* school principal signature
* QR verification
* clean typography
* professional spacing

The PDF should look formal and printable.

---

# QR Verification Rules

Each SKL PDF must contain:

* unique verification token
* QR code linked to:
  /verify/[token]

Verification page must display:

* valid / invalid status
* student name
* letter number
* generated date

---

# Security Rules

* Use Supabase RLS
* Validate all user input
* Use rate limiting
* Sanitize all requests
* Never expose secret keys to client
* Never expose full student database
* Use environment variables

---

# API & Data Fetching Rules

* Use Server Actions or API Routes
* Do not fetch sensitive data directly from client
* Use server-side validation
* Return consistent API response:

{
success: boolean,
data: any,
message: string
}

---

# Performance Rules

* Use dynamic imports when needed
* Optimize images
* Use Next.js Image component
* Use caching for repeated requests
* Optimize database queries
* Avoid unnecessary client-side rendering

The app must handle high traffic during graduation announcement day.

---

# Admin Dashboard Rules

Features:

* Login
* CRUD students
* Import CSV/Excel
* Update graduation status
* Generate PDF
* Download recap

Dashboard must:

* use glassmorphism
* responsive layout
* clean sidebar navigation
* loading states
* success/error notifications

---

# Environment Variables

## Public

NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY

## Server Only

SUPABASE_SERVICE_ROLE_KEY
PDF_SECRET_KEY
QR_SECRET_KEY

Never expose server-only variables to client.

---

# Git Rules

Commit after every major change.

Commit format:

* feat:
* fix:
* refactor:
* style:
* docs:

Example:
feat: add graduation PDF generator
fix: resolve QR verification issue

---

# Do Not

* Do not use TypeScript
* Do not create folders without confirmation
* Do not expose student data publicly
* Do not hardcode secrets
* Do not generate PDF on client-side
* Do not remove existing features without confirmation
* Do not use useEffect for primary data fetching
* Do not install new packages without confirmation

---

# Expected Final Result

The final application must be:

* modern
* elegant
* production-ready
* responsive
* scalable
* secure
* optimized for Vercel
* visually premium
* easy for parents and students to use

The website should feel like a professional modern school platform with glassmorphism aesthetics and smooth UX.
