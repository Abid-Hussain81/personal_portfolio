# Private outreach tracker

Open `/admin-login` on the portfolio. The public shell contains a password prompt. The server checks a private cookie on every data request. There is no public signup, dashboard link, automatic messaging or automatic capture of external application forms.

## Local setup

Use Node 22.13 or later. From the portfolio directory run these commands on a fresh checkout.

```sh
node scripts/tracker.mjs init
npm run dev
```

Read `TRACKER_PASSWORD` in the ignored `.env.local` file. It is a randomly generated secret. Keep it in a password manager. Use a separate random production password of at least 20 characters. Changing the password and restarting the server invalidates earlier sessions. Ten unsuccessful attempts within ten minutes pause sign-ins for this single-admin workspace.

Local mode is for one Node process. It stores individual JSON files in `.tracker/` outside the public folder. Records and credentials are excluded from Git. Back up the lead files securely. A fresh clone has no previous contacts. The optional command `node scripts/tracker.mjs init path/to/list.json` imports a trusted research export in the original prospect format and skips known names. It does not read spreadsheets or overwrite ongoing conversations.

## Firestore on Vercel

1. Create or select a **dedicated Firebase project** on the Spark plan. Set up the default Cloud Firestore database in production mode. Keep client reads and writes denied. The server uses IAM. Restrict the service account to the database access needed by the tracker. A dedicated account with Cloud Datastore User access in a dedicated project is sufficient.
2. Keep its key file outside this repository. Set the server-only variable `TRACKER_FIREBASE` to the entire compact one-line JSON service account object. Preserve the escaped newlines in the private key. In `.env.local`, wrap the JSON in single quotes. In Vercel, paste the raw JSON without enclosing quotes. Never use a `NEXT_PUBLIC_` prefix. Do not put a credential in a chat, a screenshot or a commit.
3. Stop local edits. Back up `.tracker/lead-*.json`. Set the Firebase variable in `.env.local` and run `node scripts/tracker.mjs upload YOUR_PROJECT_ID`. This requires the exact destination project ID. It imports the current records, including dated activities. A nonempty destination aborts the transaction. No access tokens or previous sessions are migrated.
4. Set `TRACKER_PASSWORD` and `TRACKER_FIREBASE` for Production in the portfolio’s Vercel project. Keep production credentials out of previews. Deploy and confirm that the dashboard displays **Firestore** and the expected lead count. Vercel never uses the local file mode. Absent credentials leave private data unavailable.
5. To keep local development independent, remove the Firebase variable from your local environment after migration and restart. The local files are a separate snapshot. New changes do not synchronise between local files and Firestore. Use a single authoritative database for ongoing outreach.

[Firestore quotas](https://firebase.google.com/docs/firestore/quotas) · [Server authentication](https://firebase.google.com/docs/firestore/security/get-started) · [Firestore IAM](https://cloud.google.com/firestore/docs/security/iam)

## Daily use

- Open a company to read its research, original draft and contact route. Check the business and permissions before approaching anyone.
- After sending an application, select **Log activity**, choose **Application**, set the actual date and channel, and add the message or outcome. Review the stage, next action and date before saving. A stage change alone does not create an activity.
- **Activity log** filters the full record by day, channel and text. Notes are excluded from contact counts. The latest interaction is determined by its activity date. Dates use Pakistan time. A due date is a reminder inside the dashboard.
- Use **Sign out** on a shared computer. Sessions expire after eight hours. If two tabs edit the same version of a lead, the second save is rejected. Reload the record before retrying.

## Release checks

Confirm an anonymous request to `/admin-login/api` returns 401, the HTML and browser assets contain no prospect data, and `/admin-login` sends noindex. Sign in, create a disposable test lead in an isolated test database, save a dated interaction and a backdated note, reload, and verify both the pipeline and activity log. Check logout and expired sessions. Never use public demo data as proof of an actual approach.

## Repeatable Codex research intake (dashboard)

Use the authenticated dashboard's **Import leads** action after the first migration. Paste a JSON array or select a `.json` file, with at most 30 records and 300 KB per batch. Preview the new, duplicate, blocked and invalid rows before clicking **Import**. Only valid new rows are created. The server rechecks existing and within-batch matches at import time (company name, website host or profile URL, email). Re-importing the same research does not overwrite records, research, stages or history. Manual new leads also check for duplicates. If two legitimate companies share a website or name, review the existing match manually.

The recommended export format is:

```json
[
  {
    "name": "Example Hotel",
    "market": "UK",
    "segment": "Independent hotel",
    "url": "https://example.com",
    "evidenceUrl": "https://example.com/rooms",
    "verifiedOn": "2026-12-25",
    "contact": "Public business contact route",
    "email": "info@example.com",
    "grade": "A",
    "research": "Observed issue, evidence, buyer fit and proposed next step.",
    "subject": "Question about direct bookings",
    "draft": "A personalized draft for review, not yet sent.",
    "next": "Verify contact eligibility and review draft",
    "due": "2026-12-28"
  }
]
```

The original `seg`, `role`, `ref`, `fact`, `question`, `msg`, `step` style exports remain supported. Imported leads start in **Review** with contact eligibility **Unreviewed** and empty activity history; no claimed outreach or success is imported. An explicit **Do not contact** in the source is retained for new records. If it matches an existing active lead, the preview warns you to review that record before outreach. An existing suppressed record cannot be overwritten by a batch.

Open a lead and edit its source, verification date, email, research, subject and message. Review the business type and contact eligibility under applicable marketing rules; record the reason before choosing Approved. Draft copying requires a saved approval and is disabled for suppressed/closed/on-hold leads. There is no automatic email sender. You must send a reviewed message yourself and log an actual First contact, Follow-up, Reply, Proposal or Won activity with its date. If someone opts out, set Do not contact: the record stays for suppression, its due date clears, and it is excluded from the daily queue. Reactivate only after verifying a legitimate change in eligibility and deliberately updating both decision and stage.

Today's action queue surfaces reviews, ready first contacts and dated follow-ups; future and inactive/suppressed records are excluded. The campaign panel defaults to 25 Dec 2026–24 Jan 2027, with editable start/end dates for the current view. It counts unique prospects with dated outreach, replies, proposals and wins in the selected range. Log Won only for an actual paying client's deal; a stage alone does not establish a dated campaign win. The metric cards below show the whole pipeline, distinct from the campaign window.

The single-admin password, existing session cookies and Firestore configuration are unchanged. New fields are optional for existing records, so no database migration is required. Back up production data before release as usual. Run `node scripts/tracker-intake.test.mjs` for offline validation and duplicate, suppression, queue and campaign tests. Test the authenticated workflow in local mode with disposable records, not in production.
