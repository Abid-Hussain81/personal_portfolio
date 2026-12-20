# AabiDev subscription demo

**Planning draft · December 20, 2026.** Build later as a separate Next.js application. No Stripe or Clerk resources, DNS records or deployments have been created. The proposed address is `billing.aabidev.site`. Verify domain access, hosting terms and sandbox access before implementation.

## What a founder can try

Show how a paying customer gets access, what happens when a renewal fails and how they recover. Use a small quote builder for independent consultants so the visitor can see what their subscription unlocks.

1. Sign in, open a sample quote and compare monthly and annual prices.
2. Subscribe in Stripe test mode. Return to a dashboard with the current plan, billing status, next billing date and invoice history.
3. Save a quote on Starter. Preview the cost of upgrading to Pro and unlock branded quotes only after the upgrade succeeds.
4. Update a payment method or schedule cancellation. Show the date access ends and what happens to saved quotes.

Keep a persistent **Test mode · No real charges** label. Use sample data and link to Stripe's test instructions. Offer a read-only walkthrough for visitors who do not want an account. Use a recorded sandbox run for failed renewals if advancing time is impractical during a visit. Label it clearly.

## Proposed scope

| Decision | First build |
| --- | --- |
| App | Next.js App Router, TypeScript, Clerk sign-in, PostgreSQL and a small background worker |
| Accounts | One Clerk user owns one demo workspace and one Stripe customer. No teams or marketplace payouts. |
| Plans | Starter and Pro, each monthly or annual. Choose example prices and currency before setup. One active subscription per workspace. |
| Checkout | Stripe-hosted Checkout in subscription mode, test cards only. Server maps approved plan choices to test price IDs. |
| Management | Stripe customer portal for payment methods, invoices and cancellation at period end. Keep upgrades inside the app with an explicit price preview. |
| Recovery | Proposed three-day grace period for previously paid accounts. After expiry, saved quotes stay readable and editing pauses. Initial payment failures unlock nothing. |

The portfolio’s two-week offer covers one paid workflow and one plan. Estimate this broader demo separately after validating the sandbox and integration choices.

## Build order and acceptance checks

### 1. Establish the workspace

- Verify the Stripe sandbox, supported test features, Clerk development instance and isolated database. Do not use production credentials or real customer data.
- Store accounts, quotes, checkout attempts, subscriptions, invoices and webhook receipts. Enforce unique Clerk IDs, Stripe customer IDs, subscription IDs, invoice IDs and event IDs where applicable.
- Resolve ownership from the server session on every request. A second user cannot read the first user’s quotes, open their billing portal or change their subscription.

### 2. Deliver one paid workflow

- Start with Starter monthly. Persist a checkout attempt and reuse its idempotency key for retries of the same operation. Lock concurrent starts per workspace, reuse an open session and reconcile expired attempts before starting another.
- Verify the webhook signature against the raw request body. Reject invalid signatures and live-mode events. Save valid events durably before acknowledging delivery. Process them with retries and deduplicate repeated events.
- Map Checkout completion to the account. Reconcile the latest subscription and paid invoice with Stripe before granting access. The return page can show “Confirming payment” while it waits.
- Verify that closing the checkout tab after payment still unlocks the workflow. Double clicks, webhook replays and out-of-order events must leave one subscription and one entitlement.

### 3. Add the billing lifecycle

- Add annual pricing and Pro. Preview proration before confirmation. Use a supported pending update for an immediate paid upgrade. A failed upgrade keeps the prior plan. Defer simultaneous plan and billing interval changes.
- Handle paid invoices, payment failures, authentication requests, subscription updates and cancellations. Show a recovery path for failed payments. Reconcile after returning from the portal and after webhook delivery.
- Use Stripe test clocks on isolated fixtures for renewal, failure, recovery, grace expiry and cancellation. Ensure an old invoice event cannot revoke a newer paid period. Verify access stays active through the paid term when cancellation is scheduled.

### 4. Prepare public proof

- Test mobile and desktop, keyboard navigation, separate accounts, missing notifications, worker retries and a delayed webhook. Add a reconciliation task for unresolved attempts, a reset policy and limits on demo account creation.
- Deploy a preview, verify the signing secret and callback URLs for that environment, and confirm test mode end to end. Keep account pages private and out of search results.
- Record a short walkthrough. Publish a portfolio case study only after verification. Show the test conditions, screenshots and results, identify it as an independent sandbox demo and link to the payment integration service.

## Before building

Confirm the demo product, example pricing, recovery policy and host. Check the Stripe account configuration against the plan. Keep the existing portfolio and contact workflow independent.

Reference guides cover [subscription Checkout](https://docs.stripe.com/payments/checkout/build-subscriptions), [subscription events](https://docs.stripe.com/billing/subscriptions/webhooks), [webhook verification](https://docs.stripe.com/webhooks), [idempotent requests](https://docs.stripe.com/api/idempotent_requests), [pending updates](https://docs.stripe.com/billing/subscriptions/pending-updates), [customer self-service](https://docs.stripe.com/customer-management) and [test clocks](https://docs.stripe.com/billing/testing/test-clocks).
