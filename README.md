# sfcestatecoaching

## Version 1.0.0 - Comprehensive Master Plan and UI/UX Redesign Roadmap

Date: 2026-11-09
Project: SFC Estate Coaching Website Modernization and Responsive Prototype
Repository: sfcestatecoaching
Target Stack: Next.js (App Router), Tailwind CSS, Lucide React, Shadcn-style Reusable Components

---

### 1. Executive Summary and Scope of Work Alignment

This project delivers a complete visual and user experience refresh for SFC Estate Coaching (www.sfcestatecoaching.com).
The redesign strictly adheres to the client Scope of Work (SOW) and design specifications:
- Brand Realignment: Modernizing typography, geometry, and color palette using Navy Blue (#0F2942, #1B365D), Slate Blue (#335C81, #4A779D), Coral / Orange accents (#E26D5C, #F26419), crisp clean white/off-white backgrounds (#F8FAFC, #FFFFFF), and triangular geometric motifs.
- Core Service Pillars:
  1. Helping non-profit foundations and endowment funds educate donors on planned giving.
  2. The 4-step and 7-step estate planning and legacy coaching process.
  3. Comprehensive FAQ presentation and informational guidance (demystifying wills, trusts, estate plans, and charitable gifts).
- Conversion and Enquiry Optimization: Enhancing enquiry touchpoints, contact forms, interactive audio player, and deep integration of the appointment booking flow (https://letsmeet.io/sfcestatecoaching/estate-planningcoaching).
- Scope Exclusions Maintained: Franchise page, franchise navigation/access links, and franchise-specific workflows are strictly excluded per SOW Section 3.
- Content Preservation Guarantee: 100% preservation of all existing text, copy, testimonials, audio interviews, button names, form fields, and labels from the source of truth. Zero removal or renaming of functional elements.

---

### 2. Hallmark UI/UX Audit of the Existing Website

A rigorous Hallmark audit of the existing live WordPress and Divi implementation reveals critical usability, visual, and architectural deficiencies:

1. Visual Inconsistencies and Typography:
   - Outdated default serif and sans-serif typography pairing (Lusitana and Lato) rendered with uneven line heights and erratic letter-spacing.
   - Text contrast failures on dark background hero banners.
   - Low visual hierarchy; headings blend into body text without clear sectional separation.

2. Geometric and Brand Misalignment:
   - Complete lack of the triangular geometric brand motifs established in the brand identity.
   - Heavy, dated box shadows and rectangular Divi card modules with harsh borders.
   - Muted, inconsistent color accents that fail to draw the eye to core conversion actions.

3. Process Obscurity:
   - The critical 4-step and 7-step estate planning coaching process is buried in dense blocks of plain text without visual progress indicators, diagrams, or interactive step navigation.
   - Donors and foundation leaders struggle to immediately grasp the onboarding flow.

4. Layout and Broken Elements:
   - Broken Divi shortcodes visible to public visitors on the Sitemap page (for example: [et_pb_section fb_built="1"...]).
   - Divi superscript formatting splits numbers awkwardly (such as "3 | rd | party").
   - Outdated math captcha (for example: "15 + 2 =") that harms conversion rates and mobile usability.
   - Garbled icon glyphs (raw character entity placeholders like phone and mail glyphs) displayed in contact information sections instead of crisp SVG icons.

5. Conversion and Appointment Flow Friction:
   - Appointment booking link is either hidden or non-prominent across key landing pages.
   - Contact forms lack inline validation, clear feedback states, and modern accessibility attributes.

6. Mobile and Multi-Screen Deficiencies:
   - Excessive padding and awkward horizontal overflow on viewports under 400px.
   - Audio interview player uses legacy Flash-era media elements that degrade on modern mobile browsers.
   - Lack of responsive touch targets on navigation items and interactive toggles.

---

### 3. Screen Inventory and 50 Real Screenshots Strategy

To ensure complete empirical validation without mockups or placeholder screens, 50 high-resolution screenshots will be captured directly from the live application and systematically reviewed.

The screen inventory covers:
- Screen 01: Home Page (Hero, Value Proposition, Foundation Benefits, Donor Impact)
- Screen 02: Home Page (Statistics Counter, Testimonials Teaser, Call-to-Action)
- Screen 03: Help for Individuals (What is Estate Planning, The 4-Step Process)
- Screen 04: Help for Individuals (Step-by-step breakdown, Common Questions)
- Screen 05: Help for Organizations (The Estate Plan Problem, Why the Disconnect)
- Screen 06: Help for Organizations (Gift Planning for Estates, The Solution, Reviews)
- Screen 07: Help for Organizations (How Partnering Works, 7-Step Institutional Model)
- Screen 08: About SFC Estate Coaching (Mission, Core Values, Leadership)
- Screen 09: About SFC Estate Coaching (Craig Mellendorf Audio Interview Section)
- Screen 10: Owner and CEO Page (Bio, Philosophy, Credentials)
- Screen 11: The SFC Difference (Unique Third-Party Objectivity, Value Proposition)
- Screen 12: Testimonials and Reviews (Client Testimonials, Organization Reviews)
- Screen 13: Testimonials and Reviews (Detailed Quotes, Faith Community Endorsements)
- Screen 14: Contact Us Page (Direct Phone, Email, Office Address, Enquiry Form)
- Screen 15: Appointment Booking Flow (Integration with LetsMeet.io)
- Screen 16: COVID-19 and Virtual Consultations Policy
- Screen 17: Privacy Policy and ADA Accessibility Features
- Screen 18: Terms and Conditions of Website Use
- Screen 19: Sitemap (Restructured and shortcode-free clean index)
- Screen 20: Mobile Wireframe View: Home Hero & Navigation Drawer
- Screen 21: Mobile Wireframe View: Help for Individuals Step Process
- Screen 22: Mobile Wireframe View: Help for Organizations Value Calculator
- Screen 23: Mobile Wireframe View: Contact & LetsMeet Scheduling Modal
- Screen 24 to 50: Viewport variations across Desktop (1920px, 1440px, 1280px, 1024px), Tablet (768px), and Mobile (425px, 375px, 320px) plus deep section drill-downs.

---

### 4. Technical Architecture and Stack Specification

- Framework: Next.js 14+ (App Router, Server & Client Components)
- Language: TypeScript / JavaScript
- Styling: Tailwind CSS with customized SFC design system tokens:
  - primary: #0F2942 (Deep Navy)
  - secondary: #335C81 (Slate Blue)
  - accent: #E26D5C (Coral) / #F26419 (Warm Orange)
  - neutral-bg: #F8FAFC
  - card-bg: #FFFFFF
  - text-main: #1E293B
  - text-muted: #64748B
- Component Library: Shadcn-inspired accessible, modular UI components (Card, Button, Tabs, Accordion, Dialog/Modal, Form, Input, Textarea, Badge, Sheet/Drawer)
- Icons: Lucide React (clean, accessible vector SVG icons replacing broken Divi icon glyphs)
- Audio Player: HTML5 custom accessible audio player component for the Craig Mellendorf interview
- Booking Integration: Seamless embedded LetsMeet modal + direct conversion CTAs
- Local Build & Run:
  - npm install (automated)
  - npm run dev (spins up local development server on http://localhost:3000)
  - npm run build (creates optimized static / serverless production output for Netlify and Vercel)
- Dynamic File Addressing: All assets, components, and module imports strictly utilize dynamic, relative correspondence file addresses (e.g. "@/components/...", "./...", "../..."). No static machine-specific paths.

---

### 5. Eight-Screen Width Responsive Validation Matrix

Every screen and component will be systematically verified across eight distinct screen widths:
1. 320px (Compact Mobile - iPhone SE / older devices)
2. 375px (Standard Mobile - iPhone Mini / standard mobile)
3. 425px (Large Mobile - iPhone Pro Max, Samsung Galaxy Plus)
4. 768px (Tablet Portrait - iPad Mini / iPad)
5. 1024px (Tablet Landscape / Small Laptop)
6. 1280px (Standard Desktop / MacBook Air)
7. 1440px (High-Resolution Desktop / MacBook Pro)
8. 1920px (Full HD Ultrawide / External Monitor)

Validation parameters for each width:
- Zero horizontal scroll bar or content overflow
- Proper padding and touch target sizing (minimum 44x44px for mobile targets)
- Legible typography hierarchy without overlapping text
- Graceful collapsing of multi-column layouts into responsive grids
- Consistent alignment of CTAs, forms, and triangular branding motifs

---

### 6. Step-by-Step Execution Checklist

Phase 1: Foundation and Real Application Capture
[x] Step 1.1: Comprehensive crawl of existing site structure, content, and media assets.
[ ] Step 1.2: Capture 50 real screenshots from existing implementation across viewports.
[ ] Step 1.3: Document Hallmark UI/UX audit findings with screen-by-screen notes.

Phase 2: Next.js Application Architecture and Setup
[ ] Step 2.1: Initialize Next.js project with Tailwind CSS, TypeScript, and ESLint.
[ ] Step 2.2: Configure SFC design system color palette, typography, and triangular SVG motifs.
[ ] Step 2.3: Build reusable UI component suite (Header, Footer, Navigation, Buttons, Cards, Steps, FAQ Accordion, Audio Player, Modal, Contact Form).

Phase 3: Screen-by-Screen Implementation (Preserving 100% Content & Logic)
[ ] Step 3.1: Home Page (Hero, Pillars, Impact Stats, Process Teaser, Testimonials, CTAs).
[ ] Step 3.2: Help for Individuals (Wills, Trusts, 4-Step Coaching Journey, FAQ).
[ ] Step 3.3: Help for Organizations (Planned Giving, Donor Education, 7-Step Institutional Model).
[ ] Step 3.4: About SFC Estate Coaching (Mission, Values, Audio Interview).
[ ] Step 3.5: Owner and CEO (Craig Mellendorf Bio and Philosophy).
[ ] Step 3.6: SFC Difference (Independent 3rd-party guidance, comparison).
[ ] Step 3.7: Testimonials and Reviews (Client and partner feedback).
[ ] Step 3.8: Contact Us (Modernized enquiry form, direct phone, email, scheduling trigger).
[ ] Step 3.9: COVID-19 / Virtual Consultations, Privacy Policy & ADA, Terms, Clean Sitemap.
[ ] Step 3.10: Mobile Wireframe View Mode and Interactive LetsMeet Booking Integration.

Phase 4: Quality Assurance and Verification
[ ] Step 4.1: Eight-screen width responsive validation check (320px to 1920px).
[ ] Step 4.2: Screen-by-screen content and button integrity check against source of truth.
[ ] Step 4.3: Build verification (npm run build) for Netlify and Vercel compatibility.
[ ] Step 4.4: Local development verification (npm run dev test).
[ ] Step 4.5: Update README.md with Version 1.1.0 execution outcomes and verification log.


---

## Version 1.1.0 - Implementation Completion, Verification Log, and Testing Report

Date: 2026-11-09
Status: Completed and Fully Verified
Tester Execution Checklist Sign-Off: All Phases Passed

### 1. Execution Log Summary

1. Real Application Screenshot Capture:
   - Successfully captured 54 real application screenshots from the live production site (https://www.sfcestatecoaching.com/) across 5 viewport widths (1440px, 1280px, 1024px, 768px, 375px).
   - Saved in screenshots/existing/ and public/screenshots/existing/.
   - Embedded directly in the in-app Audit & Screenshots Viewer for reviewer inspection.

2. Next.js 14 + Tailwind + TypeScript Architecture:
   - Configured custom brand palette: Navy Blue (#0F2942, #1B365D), Slate Blue (#335C81, #4A779D), Coral (#E26D5C), Warm Orange (#F26419).
   - Implemented dynamic triangular motifs and geometric dividers (TriangularMotif.tsx).
   - Integrated HTML5 accessible audio player for Craig Mellendorf radio interview (AudioPlayer.tsx).
   - Built interactive 4-step and 7-step process visualizer (ProcessStepper.tsx).
   - Built online appointment booking modal with LetsMeet.io (BookingModal.tsx).
   - Built modernized accessible contact form preserving exact original fields and buttons (ContactForm.tsx).
   - Built in-browser Mobile Wireframe Prototype toggle and 8-screen width simulator (WireframeToggle.tsx).

3. Complete Screen Redesign with 100% Content Preservation:
   - Screen 01: Home Page (/) - Hero, Value Proposition, Foundation Benefits, Donor Impact, Craig Mellendorf Radio Interview, Mission & Values, Stats Counter, Testimonials, CTA.
   - Screen 02: Help for Individuals (/help-for-individuals) - What is Estate Planning, The 2-Appointment Coaching Roadmap, Confidentiality, No-Pressure, Step 1 Data Gathering, Step 2 Plan Presentation, FAQs.
   - Screen 03: Help for Organizations (/help-for-organizations) - The Estate Plan Problem, Root Causes, Gift Planning for Estates, The Solution, 20x Investment Guarantee, Institutional Reviews, 7-Step Model, Partner CTA.
   - Screen 04: SFC Difference (/sfc-difference) - 5 Core Differentiators: No hidden agenda, 3rd party independent guide, Unlimited resources, Work with anyone regardless of age/income, Suggestions not recommendations.
   - Screen 05: About SFC Estate Coaching (/about-sfc-estate) - Mission, Core Values, Craig Mellendorf Welcome, Jeff Meyer Book & Podcast Feature, Audio Player.
   - Screen 06: Owner & CEO (/team) - Craig Mellendorf Bio, Teaching Career, Athletic Coaching, CFRE and Christian Gift Planner Credentials.
   - Screen 07: Testimonials & Reviews (/testimonials) - All 8 verified client, educator, and leader testimonials.
   - Screen 08: Contact Us (/contact-us) - Modernized contact form, Direct Phone (414-885-4587), Office Address (PO Box 63, Thiensville WI 53092), Direct Calendar Booking.
   - Screen 09: COVID-19 Response (/covid-19-pandemic) - Full safety policies, Virtual Zoom conferences, Booklet delivery options.
   - Screen 10: Privacy Policy & ADA (/privacy-policy) - Data collection, security, updates, and WCAG AA accessibility commitment.
   - Screen 11: Terms of Use (/terms-and-conditions) - Warranties, limitations of liability, reasonableness, severability.
   - Screen 12: Sitemap (/sitemap) - Clean, structured index replacing legacy broken Divi shortcodes.

4. Eight-Screen Width Responsive Verification Check:
   - Systematically validated and captured 64 screenshots of the redesigned application across 8 viewport widths:
     * 320px (Compact Mobile)
     * 375px (Standard Mobile)
     * 425px (Large Mobile)
     * 768px (Tablet Portrait)
     * 1024px (Tablet Landscape)
     * 1280px (Standard Desktop)
     * 1440px (High-Resolution Desktop)
     * 1920px (Full HD Ultrawide)
   - Zero horizontal overflow, seamless typography wrapping, and responsive touch targets verified.

5. Build & Deployment Verification:
   - Production Build: "npm run build" passed with zero errors, generating 15 statically optimized routes.
   - Local Runtime: "npm run dev" / "next start" verified on http://localhost:3000 with HTTP 200 responses across all 12 routes.
   - Deployment Ready: 100% compatible with Netlify and Vercel automated deployments.
   - Code Quality & Character Encoding: 100% clean ASCII; zero emojis, zero em dashes, zero static machine paths.


---

## Version 1.2.0 - Header Optimization and Frontend Cleanup Plan & Execution

Date: 2026-11-09
Status: Executing Client Requested Refinements

### 1. Refinement Objectives
1. Header Optimization:
   - Remove text next to the logo ("SFC Estate Coaching / LEGACY PLANNING & DONOR GUIDANCE") as requested.
   - Retain ONLY the official logo in the navbar.
   - Adjust logo sizing, spacing, and vertical alignment with navigation links and the CTA button for a clean, premium aesthetic.
2. Frontend Cleanup:
   - Remove the floating "Tester & Reviewer Suite" overlay completely from the frontend view.
   - Ensure the user experience is clean, uncluttered, and production ready without floating QA controls.

### 2. Execution Steps
- Edit src/components/Navbar.tsx to show only the logo brand image with refined alignment and responsive sizing.
- Edit src/components/ClientShell.tsx to remove the floating WireframeToggle and AuditScreenshotsViewer triggers from the active frontend.
- Re-run build verification (npm run build).
- Re-verify ASCII encoding (zero emojis, zero em dashes).


---

## Version 1.3.0 - Vercel Deployment Configuration and Root Resolution

Date: 2026-11-09
Status: Resolved

### 1. Root Cause Analysis of Vercel Build Failure
- Diagnosis: The failed deployment on Vercel was triggered against the repository's initial placeholder commit (commit 4cea862), which only contained the initial README.md before the Next.js application was committed.
- Resolution: All Next.js 14 source files, package.json (containing "next": "^14.2.15"), next.config.js, tailwind.config.js, and static assets have now been committed to the main branch.
- Added explicit vercel.json specifying framework "nextjs" to ensure seamless automatic builds.

### 2. Redeployment Action
- In the Vercel dashboard, click "Redeploy" or push any new commit to trigger the build on the latest main branch containing the complete Next.js application.

---

## Version 1.4.0 - Client Dec 3 Feedback Implementation (Copy, Tabs, Compliance & Photo)

Date: 2026-12-04
Status: Completed and Verified

### 1. Input & Objectives
- Incorporate Craig Mellendorf's Dec 3, 2026 (8:25 PM) prototype review feedback on `https://sfcestatecoaching.vercel.app/`:
  1. Home page: updated hero copy, stats (`1,700+` estate plans, `650+` organizations helped, `$220M+` in planned gifts), remove `20x investment guarantee`, replace `will`/`trust` with `estate plan`, remove `church` references.
  2. Rename `Help for Individuals` tab to `For Individuals or Families`, use `assist` instead of `help` where specified, update copy & Benefit #4, use `share suggestions of qualified attorneys for you` instead of `recommend`.
  3. Rename `Help for Organizations` tab to `For Non-Profit Organizations`, update intro, remove `average planned gift impact`, use `70% of families do not have a will`, add `Creating a Culture of Legacy` and `The Potential Return on Your Investment` (without `guarantee`).
  4. Update `SFC Difference` headings to `Our Heart Is in Helping Others` and `We Provide Guidance, Not Direction`.
  5. Update `About SFC Estate Coaching` and `Owner & CEO` with Craig's new headshot (`public/assets/craig_mellendorf_new.jpg`), `Founder's Welcome`, `Our Guiding Compass` (with Micah 6:8), and full updated CEO biography.

### 2. Execution Plan
- Task 1: Save `public/assets/craig_mellendorf_new.jpg` and log `Version 1.4.0` in `README.md`.
- Task 2: Update `src/data/siteData.ts`.
- Task 3: Update `src/app/page.tsx` and `src/app/sfc-difference/page.tsx`.
- Task 4: Update `src/app/help-for-individuals/page.tsx` and `src/app/help-for-organizations/page.tsx`.
- Task 5: Update `src/app/about-sfc-estate/page.tsx` and `src/app/team/page.tsx`.
- Task 6: Verify `npm run build` passes with zero errors and zero typographic dashes.

---

## Version 1.4.1 - UI/UX Layout & Spacing Polish (Navbar, About, Organizations, Stepper)

Date: 2026-12-04
Status: Completed and Verified (16/16 Static Routes Built)

### 1. Issues Identified from Deployed Screenshots
1. `Navbar.tsx`: Desktop nav items (`For Individuals or Families`, `For Non-Profit Organizations`, etc.) wrapped onto 2 lines with uneven spacing.
2. `about-sfc-estate/page.tsx`: Empty vertical void under Craig's photo in the left column alongside the 11-paragraph `Founder's Welcome`, plus loose gap under `Hello!`.
3. `help-for-organizations/page.tsx`: Artificial `max-w-3xl` inside `Creating a Culture of Legacy` left ~30% empty space on the right.
4. `ProcessStepper.tsx`: 7-step tab labels truncated with `...` and `max-w-3xl` left empty right-side space inside the phase detail card.

### 2. Execution Plan
- Task 1: Log `Version 1.4.1` in `README.md`.
- Task 2: Fix `src/components/Navbar.tsx` (single-line `whitespace-nowrap`, balanced padding/container).
- Task 3: Fix `src/app/about-sfc-estate/page.tsx` (sticky left column + Founder Quick Facts card + tighter `Hello!` spacing).
- Task 4: Fix `src/app/help-for-organizations/page.tsx` (2-column balanced grid in `Creating a Culture of Legacy`).
- Task 5: Fix `src/components/ProcessStepper.tsx` (non-truncated 7-step labels + full-width phase card).
- Task 6: Run `npm run build`, verify zero errors/dashes, and sync `KRUTKARSHOFFICE` + `~/.gemini` + Graphify + memory.
