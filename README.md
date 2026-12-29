# BHPP-CGGC HSE Department Management System | v25.11.0

**Balakot Hydropower Project — CGGC HSE Department**

This is an additive update to the existing BHPP-CGGC HSE PWA. The existing Dashboard, 14 original core modules, branding assets, local storage, Supabase integration, office announcements, report conversations, contact actions, and evidence workflows are retained. Five dedicated HSE modules have been added, bringing the active module count to 19.

## v25.11.0 changes

- Added **HSE Observation Management** for Good Observation, Positive Safety Practice, Unsafe Act, Unsafe Condition, Hazard Identification, and Stop Work Intervention.
- Separated **Incident, Near Miss & Medical Management** from observation records.
- Added a dedicated **Daily HSE Logbook** with shift, workforce, work-front monitoring, permit checks, inspections, TBT and handover fields.
- Added **Corrective Action Management** with assignment, due date, evidence, verification and closure fields. Failed inspection checklist items now create records in this module.
- Added separate **PPE Management** and **Environmental Management** modules.
- Kept legacy categories available when editing historical records, without showing those moved categories in new-record dropdowns.
- Added a dashboard quick action for observations and made the module count dynamic.
- Applied shared PTW/RA/action traceability fields only to relevant modules rather than injecting every shared field into every module.
- Added a dedicated eight-point Green Tag / Red Tag inspection checklist.
- Updated PWA cache version to v25.11.0.
- Included the full user-provided 20-part master instruction as `MASTER-PROJECT-INSTRUCTION-FULL-20-PARTS.txt`, plus the Urdu translation `MASTER-SPECIFICATION-20-PARTS-UR.txt`.

## Modules

The app now has 19 active modules: the original project/HSE/risk/PTW/training/inspection/incident/civil/mechanical/plant/emergency/occupational health/documentation/reporting areas, plus Observation Management, Daily HSE Logbook, Corrective Action Management, PPE Management, and Environmental Management.

## QA results

- `node --check app.js`: passed.
- `node --check qa-static-check.js`: passed.
- `node qa-static-check.js`: **53/53 static checks passed**.
- Duplicate HTML IDs: none detected.
- ZIP integrity: to be checked at packaging.

Static QA does not prove live Supabase security, real multi-user access, cross-device sync, push/SMS delivery, or actual Android/iPhone/Windows device behavior.

## Upload to GitHub

1. Back up the current repository before replacing files.
2. Extract this ZIP.
3. Upload the contents of the extracted folder to the repository root, not the ZIP itself and not an extra nested folder.
4. Keep the `vendor` directory and `vendor/supabase.js` file.
5. Commit to the `main` branch and let the repository's existing GitHub Pages deployment run.
6. Do not create a second competing Pages workflow if the repository already has one.

## Supabase safety

- The existing base schema has already been applied to the live project. **Do not rerun `supabase-schema.sql` on that project.**
- Existing SQL migrations require backup and authorized Supabase admin review before applying.
- Never put a `service_role` key in frontend code or GitHub.
- Test with separate Admin, Office User, Site Officer and Reporter accounts before real operational use.

## Still requiring live verification / provider setup

- Live RLS and Storage policy testing with separate accounts.
- Actual cross-device and offline/cloud conflict testing.
- Phone OTP/SMS provider configuration.
- Push notification delivery configuration.
- Complete profile-photo upload workflow.
- Native PDF/Word/Excel export validation.
- End-to-end tests on actual Android, iPhone, Windows and desktop browsers.
- Operational verification of each new form and workflow with BHPP HSE users.

This package is a development/deployment candidate, not a certified production release.
