# BHPP-CGGC HSE | GitHub Deployment Package v25.10.4

**Balakot Hydropower Project — CGGC HSE Department**

This repository contains the current BHPP-CGGC HSE Progressive Web App (PWA) source. It is prepared for GitHub repository upload and static hosting (GitHub Pages or another HTTPS host).

## Included

- Existing 14 top-level HSE modules and current operational forms.
- PWA manifest, service worker, responsive UI, CGGC branding and icons.
- Local browser storage and Supabase client integration.
- Office announcements, record conversations, user contact actions and evidence workflows.
- Additive Supabase security/messaging migration and private evidence bucket setup SQL.
- Static QA script (`qa-static-check.js`).

## Important release status

This is a **GitHub deployment candidate / development package**, not a fully verified production release. Static QA currently passes **38/38 checks** and `app.js` passes Node syntax validation. Live Supabase migration, real multi-role security tests, cloud/offline conflict tests, and end-to-end testing on actual Android/iPhone/Windows devices have not been certified by this package.

Do not represent untested external integrations as live or production verified.

## Upload to GitHub

1. Create/open the intended GitHub repository.
2. Back up or download the current repository before replacing files.
3. Extract this ZIP. Upload the **contents** of the extracted folder to the repository root (not the ZIP file itself and not an extra nested folder).
4. Preserve the `vendor` folder and its `supabase.js` file. GitHub upload must retain this folder structure.
5. Commit the files to the `main` branch.
6. In GitHub, open **Settings → Pages**. Select **Deploy from a branch**, choose `main` and `/ (root)`, then Save.
7. Wait for the Pages deployment to finish, then open the published HTTPS URL.

If the repository already has a GitHub Pages workflow, do not create a second competing deployment workflow. Keep the repository's existing deployment method unless it is confirmed broken.

## Supabase setup — read before running SQL

The existing project has already had its base schema applied. **Do not rerun `supabase-schema.sql` on the existing live project.** It is included as reference for a new/test project only.

For the existing project, the intended SQL sequence is:

1. Review and run `SECURITY-AND-MESSAGING-MIGRATION-v25.8.sql` once, after confirming the existing base schema is present.
2. Review and run `STORAGE-BUCKET-SETUP.sql` once, after the security migration.
3. Test with separate Admin, Office User, Site Officer and Reporter accounts before using real site data.

These SQL files change database security/storage policies. Keep a database backup and have an authorized Supabase administrator review them before execution. Do not paste a Supabase `service_role` secret into the browser. The app must use only the project's publishable/anon key.

## App connection

Open the deployed app, use its Cloud/Supabase configuration area, and enter:

- Supabase Project URL
- Supabase publishable/anon key

Configure Supabase Auth URL settings to include the deployed app URL. Phone numbers stored in profiles do not by themselves enable SMS OTP. SMS OTP requires a configured SMS provider. Push notifications require a separate supported push delivery setup.

## Local testing

Requirements: Node.js (for static QA) and Python 3 (for local HTTP hosting).

```bash
npm test
node --check app.js
python3 -m http.server 8080
```

Then open `http://localhost:8080` in a browser. PWA install and service worker behavior require HTTPS or localhost.

## Data safety

- Back up existing repository files before replacement.
- Export/backup local app data before clearing browser storage or changing browsers/devices.
- Do not delete or recreate the live Supabase project to install this package.
- Do not rerun the base schema on the existing project.
- A successful static QA run is not proof of live database security or cross-device sync.

## Current limitations requiring external setup/testing

- Live Supabase SQL migration and multi-account RLS verification.
- Actual cross-device/offline synchronization and conflict recovery tests.
- Phone OTP/SMS provider configuration.
- Push notification provider and device permission setup.
- Profile photo upload workflow.
- Native PDF, Word and Excel export validation.
- Full Android, iPhone and Windows end-to-end regression.

See `DEPLOYMENT-GUIDE-UR.txt`, `RELEASE-STATUS-v25.10.4.txt` and the SQL files for the operational notes.


## v25.10.5 update note
Official CGGC header mark enlarged; asset/cache versions aligned to v25.10.5. The 14 existing top-level modules and their data keys are preserved. The 20-part master specification remains included as the authoritative requirements document, not as 20 additional top-level modules. Static checks do not certify live cloud security, multi-user workflows, push delivery, or device end-to-end behavior. See `UPDATE-URDU-v25.10.5.txt`.
