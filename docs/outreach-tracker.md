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
