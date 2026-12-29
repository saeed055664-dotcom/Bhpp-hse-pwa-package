# BHPP-CGGC HSE Department Management System | v26.0.1

**Balakot Hydropower Project | CGGC HSE Department**

This release is based on the current GitHub repository ZIP supplied for review. It preserves the existing dashboard, navigation, local record workflows, Supabase client integration, office announcements, record conversations, contact actions, and evidence workflows.

## Main structure

- **Exactly 14 top-level HSE modules** are displayed in the application.
- The historical 19-module source definitions and legacy records are retained for compatibility.
- Observation workflows are mapped into Incident, Near Miss & Medical Management.
- Daily HSE Logbook is mapped into HSE Reporting & KPI.
- Corrective Action workflows are mapped into HSE Management System.
- PPE and Environmental workflows are mapped into Occupational Health, Welfare & Environment.
- Legacy module aliases and historical record categories are retained for compatibility.

## Branding and dashboard

- Existing dashboard and Welcome Banner are retained.
- CGGC and Energy China logos are displayed in the top header.
- The CGGC logo is used by the PWA icon assets.
- Header logo sizing has been refined for desktop and mobile widths.
- The service-worker cache has been bumped to v26.0.1 so installed PWAs can refresh the updated files.

## QA run for this package

- `node --check app.js`: PASS
- `node --check service-worker.js`: PASS
- `node --check qa-static-check.js`: PASS
- `npm test`: PASS, 13/13 checks
- No duplicate HTML IDs: PASS
- Existing embedded `hpp_hse_pwa_package.zip` integrity: PASS

Static checks do **not** prove live Supabase RLS, real multi-user permissions, cross-device synchronization, push/SMS delivery, or device installation behavior.

## Important deployment and data safety

1. Back up the current repository before replacing files.
2. Upload the contents of this package to the repository root, not the ZIP as a nested file.
3. Keep `vendor/supabase.js` and the `vendor` directory.
4. Do not rerun `supabase-schema.sql` against an already configured live project.
5. Review any SQL migration with the authorized Supabase administrator and take a backup first.
6. Never put a Supabase `service_role` key in frontend code or GitHub.
7. Test Admin, Office User, Site Officer, and Reporter accounts separately before operational use.

## Still requiring live verification

- Supabase Row Level Security and Storage policies with separate user accounts.
- Cross-device sync and offline conflict behavior.
- Phone OTP/SMS provider configuration.
- Push notification delivery configuration.
- Profile-photo upload end-to-end.
- PDF/Word/Excel export validation.
- Actual Android, iPhone, Windows, and desktop browser testing.
- Operational acceptance of forms and workflows by BHPP HSE users.

**Release status:** updated development/deployment candidate. It is not represented as production-certified.
