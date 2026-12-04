# Ahern AI — Website

## Public website design · December 3, 2026

The public site uses the Neon Design Skill with an ink-navy masthead, orange
actions, and responsive light and dark themes. The homepage introduces Mike
Ahern in Gordon, Texas. Visitors can open his biography, explore six services,
view his workshop photos, try the 3D PC builder, or request a consultation.
The AI phone demonstration and package comparison live on the phone-agent
page. Existing `/#phone-packages` bookmarks lead to
`/services/ai-phone-agents#packages`.

`public/home.css` styles the homepage. `public/site-interior.css` supplies
the shared public header and footer, service layouts, and article typography.
`public/builder-refresh.css` styles the PC builder controls. The homepage
loads a device-sized image of a desktop motherboard and a small crop of
Mike’s original portrait. The browser requests the matching AVIF at high
priority (36,861 bytes on desktop or 21,936 bytes on mobile). WebP versions
are available for browsers without AVIF support. The homepage mark and
favicon together transfer 315,855 fewer bytes than their original images.

The previous homepage scored 97/100 on [Your Website Is Ugly](https://yourwebsiteisugly.com/).
Its only failed check was image alt text. The featured hardware image now
describes the processor, heatsink, and memory slots. The homepage route test
checks that the featured image has a description. A production rescan gave
the image 10/10 and SEO 100/100. That scan timed the largest contentful paint
at 3.1 seconds. Cold mobile browser runs identified the motherboard as the
largest painted element, which informed the image optimizations.

The production build and all 93 website tests passed. Edge checks covered the homepage at 320, 390,
768, 1100, and 1440 pixels in both themes, keyboard menu dismissal, service
links, theme persistence, and the phone-package consultation handoff. All six
service pages, the public reading pages, and planning guides were checked on
desktop and mobile. The PC builder’s 3D view, parts drawer, camera controls,
and build selection were exercised at 320, 390, and 1440 pixels. The redesign
uses the existing deployment configuration.

After a successful consultation request, keyboard focus moves to the
confirmation heading. A simulated submission in each mobile theme verified
that the sticky header leaves the confirmation visible.

The release audit identified issues in the previously locked WebSocket and
file-matching dependencies. Both lockfiles now select compatible updates,
including `ws` 8.23.1. The website and embedded Satori npm audits each
reported zero vulnerabilities on December 3, 2026.

### Repeating a website audit

Invoke `$eval-website` in the Codex project you want to assess. The skill
finds the project's public URL, runs the free grader, and checks each finding
against the current source before applying a fix. For local-only work, it
can use a saved report. It verifies fixes locally and records a new score
once the grader has scanned a deployment containing the changes.

Eval Website is installed in Mike's personal Codex skills directory. It passed
the skill validator, and Codex confirmed discovery inside and outside this project.

## Security status — November 24, 2026

This read-only status check supersedes the current-status statements in the
November 2 maintenance record below; historical changes remain documented there.

- All seven Render services have a latest deployment marked live and are not
  suspended. The five Node applications and RustDesk returned HTTP 200 in fresh
  checks. The website's health response confirms its database is connected.
  The chore application's configured readiness route also returned 200.
- Fresh npm audits of the exact deployed lockfiles report zero findings for
  the website, bundled Satori, standalone Satori, Dende, Token Climb, and the
  chore app. Audits ran in temporary directories without installing packages
  or changing deployed application code. Zero known audit findings is not a
  complete security assessment.
- Current logs confirm Node 24.22.1 for the website and 24.22.2 for standalone
  Satori and Dende. The other two runtimes were verified during the November 2
  remediation; this check did not obtain new runtime-version log entries for
  those services. No error-level Render entries were returned for the sampled
  period beginning 14:30 UTC. Website CPU and memory samples show ample capacity.
- The Droplet is reachable through authenticated SSH. Docker, nginx, Tailscale,
  and AppArmor are active, both RustDesk processes run, the package consistency
  audit is empty, and no failed systemd units were reported. Root disk usage is
  16%; automatic security updates and apt timers remain enabled.
- **Droplet maintenance is due:** 31 packages are available according to the
  package lists refreshed today, including security-pocket packages. A reboot
  is explicitly required. The running kernel remains 6.8.0-147-generic, with
  6.8.0-149 already referenced by the reboot notice and 6.8.0-151 available.
  Tailscale is now 1.104.5, with 1.104.7 available. The SSH account requires a
  sudo password for privileged maintenance. This status check installed no
  packages and did not reboot the server.
- **Recovery has two distinct states:** the saved October 26 Droplet archive
  still matches its verified SHA-256; its November 2 isolated recovery report
  records 73 restored files and one SQLite database passing integrity checks.
  It is a historical recovery copy, not a fresh November 24 snapshot.
  Separately, the website's scheduled repository backup remains blocked:
  today's status command returned EPERM when opening its private configuration,
  consistent with the November 23 failed attempt documented below. New backup
  freshness cannot be verified until authorized Windows access is restored.
  No folder permissions were changed.
- Current DigitalOcean billing and provider-backup freshness were not rechecked.
  A booted replacement-server restore, interactive RustDesk session, and Dende's
  separately documented home-server installation remain outside this check.

Next maintenance priorities are restoring authorized website-backup access and
verifying a new backup, then applying the Droplet updates with sudo and verifying
the required reboot. No production deployment or infrastructure change was made
during this status check. Unrelated local work was preserved.


## Ono-Sendai owner inbox

Ono-Sendai mirrors one Gmail inbox on its own VM in provider-read-only mode. The portal receives a bounded HTTPS snapshot of sender, subject, flags, counts and dates. Owners can pair an installation at [/portal/ono-sendai/setup](https://ahernai.com/portal/ono-sendai/setup). Enter the feed key only at the VM setup prompt. The sidebar and Overview widget appear for the paired owner after the first successful import. The inbox page shows recent messages. The widget shows starred or flagged inbox mail and the unread count. Delayed sync is labeled. Other portal users and public previews have no access to the snapshot.

The Linux VM needs the Ono-Sendai release, a Google app password, the owner feed key and the overview timer. The bundled Satori client builds with esbuild and PostCSS. Its suite runs on Node 24 with the standalone matcher and spy libraries. The lockfile no longer includes picomatch (GHSA-fc5q-39xc-vjpf). Both full npm audits, the production build, 90 portal tests, 94 Satori tests and eight Chicago timezone cases passed on Windows. Call Desk and Crew Room use shared in-memory SQLite fixtures with a connection held open for each suite. Live mailbox verification requires a paired owner and a successful upload from the VM.



## Overview dashboard — November 10, 2026

The signed-in Overview is now a responsive tool dashboard:

- **Site visits:** the existing public page-view totals and a compact 30-day
  graph with an accessible daily-count table. Dates remain UTC; repeat views
  count again. Counts are not unique visitors or campaign-attributed leads.
- **Satori:** outstanding Have Tos from the signed-in person's current Central
  Time agenda, with a completion count and up to four task previews.
- **Call Desk:** open find-outs, answers awaiting relay, and unconfirmed booked
  consults. Totals include older unresolved records beyond the 500-row call-log
  window; each queue supplies up to four previews. Callback/send-info outcomes
  lack completion tracking and are not represented as due/overdue follow-ups.
- **Relay:** recorded reply activities over the last seven days, the latest three
  excerpts, and the last successful Gmail-sync timestamp. Loading the overview
  does not run a mailbox sync or send outreach. These are not unread counts.
- **Crew Room:** messages from other participants in the live shared room over
  the last seven days, with the latest three excerpts. Owner posts and private
  DM threads are excluded; the legacy portal notes are not used.

Owners see all five tools. Employees see Satori and Call Desk; other accounts
see their own Satori agenda. The public preview uses labeled sample priorities
and never requests private summaries. Each widget loads independently and has
its own unavailable state and retry; an outage or expired session is not zero.
The page's Refresh button refreshes all visible summaries.

The first three summaries use authenticated, role-gated routes at
`GET /api/portal/overview/{satori,visits,call-desk}`. Relay and Crew Room use small
read-only summary documents at `/relay/overview-widget` and `/overview-widget`
on their existing origins. Their existing owner sessions remain required; the
portal never receives credentials. Only those summary documents permit framing
by `https://ahernai.com`; normal pages retain their existing protections. The
parent checks the exact sender origin, current frame window, and payload before
rendering strings as text. No CORS, database migration, or new credential is
needed. If a session has expired, open that tool, sign in, and refresh its widget.

Validation: production build and **80 website tests pass on Node 24.22.1**,
including authenticated role/workspace isolation, counts beyond 500 records,
source failures, text escaping, bridge-origin/window rejection, incomplete
payload rejection, overlapping-refresh ordering, and readable recovery from
non-JSON/network failures. The Relay bridge also
passes all 73 tests/build against the deployed 0.5 source; Crew Room has 26 Python
checks plus JavaScript bridge tests. The website is deployed on Render; both
external summary services are deployed with their authentication intact. Live
browser verification confirms the visits graph, current Satori agenda, Call Desk
summary, and responsive layout. Verification of the two external widgets is
waiting on fresh owner sign-ins to Hosaka and Crew Room.

Relay's proxy permits portal framing only for the exact summary-document path;
other routes retain their previous frame protections. The Relay source update is
also preserved in private draft PR #2; that repository's older main branch must
be reconciled with its deployed campaign version before merging. Its hosted CI
could not start because GitHub reported an account billing/spending-limit issue;
local validation passed. No messages, mailbox syncs, task changes, or call-log
updates are triggered by loading this dashboard.


## Sales Call Desk — October 27, 2026

`/portal/call-desk` is the cold-calling desk for website prospects: a clickable
branching script, a live call sheet, a "find out, don't guess" question queue
and a shared call log. v1.1.0, built with Claude Opus 5.5. It replaces the
v1.0.0 prototype that ran as a claude.ai artifact (that copy held no data and
can be deleted).

### What changed
- `lib/call-desk.js` adds the page and `/api/portal/call-desk/*` routes behind
  the existing portal session and CSRF middleware.
- `lib/portal-schema.sql` adds additive `calldesk_calls`, `calldesk_questions`
  and `calldesk_config` tables in the **portal (Satori) Turso database**. No
  existing table is altered.
- The portal nav shows **Call Desk** to `owner` and `employee` accounts only.
- An anonymous visit to `/portal/call-desk` redirects to
  `/login?next=%2Fportal%2Fcall-desk`, and `public/portal.js` returns there
  after sign-in. That is the only allowed `next` value. Every other private
  page still redirects to plain `/login`.
- `server.js` sends any request on host `calls.ahernai.com` to
  `https://ahernai.com/portal/call-desk` with a 302. The desk is never served on
  the subdomain because portal sign-in only accepts the ahernai.com origin and
  its cookie is host-only.
- Front end lives in `public/call-desk/` (template, `style.css`, `app.js`). It
  follows the portal CSP: no inline script and no third-party fonts. It polls
  the state endpoint every 20 s while the tab is visible.

### Roles
| Action | owner (Mike) | employee (Scotty) |
| --- | --- | --- |
| Use the script, log calls, queue find-out questions | ✓ | ✓ |
| Mark an answered question as relayed | ✓ | ✓ |
| Answer find-out questions | ✓ | — |
| Mark booked consults as confirmed | ✓ | — |
| Edit availability, consult length, callback number | ✓ | — |
| Edit or delete logged calls, delete find-outs (1.2.0) | ✓ | — |
| Lift a do-not-call flag (1.2.1) | ✓ | — |
| Move a follow-up or mark it done (1.3.0) | ✓ | ✓ |

`client` and `member` accounts get a 403 and never see the nav link.

### Behaviour worth knowing
- Find-out questions are due by **5pm Central on the next business day**.
  Friday questions are due Monday. This is computed server-side.
- Do-not-call entries are returned in full on every load. They don't age out
  with the 500-row log window, so the call sheet always flags a number that
  asked to be removed. Since 1.2.1 they live in their own `calldesk_dnc` table.
- Calls and questions carry a client `request_key`, so a retried save never
  creates a duplicate.
- Pricing on the script and cheat sheet matches `/services/websites` as of
  October 27, 2026. When that page changes, update `public/call-desk/app.js`
  (the `value`, `obj_price` and `voicemail` steps) and `public/call-desk/index.html`
  (the cheat sheet).

### Validation
- `test/call-desk.test.js`: sign-in redirect and `next` hop, client refusal,
  nav visibility, no inline scripts, CSRF and origin enforcement, input
  validation, idempotent replays, owner-only answer/confirm/settings,
  question-to-call linking, do-not-call in state, and Central-time due dates
  across the November 1 DST change.
- `test/routes.test.js`: the `calls.ahernai.com` redirect.
- `npm run build` and `npm test`: 68 of 68 passing.

### Call Desk v1.2.0 — owner edit and delete, October 27, 2026
- **Call log → Edit** (owner only) opens a panel above the log to correct any
  field on a logged call. The original author and time are kept. The phone
  match key is recalculated, so do-not-call and "called before" checks follow
  the corrected number. A confirmed consult stays confirmed only if it's still
  booked at the same time; moving the time sends it back to unconfirmed.
- **Call log → Delete** (owner only) uses two clicks: the button turns red and
  asks for confirmation for five seconds. (In 1.2.0 deleting a do-not-call call
  lifted that number's flag. 1.2.1 changed that: the flag stays.) Questions asked on a deleted call stay in
  the Find-outs queue, unlinked.
- **Find-outs → Delete** (owner only) removes a question, which is handy for
  clearing test entries.
- Deletes are permanent: there is no trash or undo.
- New routes: `PATCH`/`DELETE /api/portal/call-desk/calls/:id` and
  `DELETE /api/portal/call-desk/questions/:id`, behind the same session, CSRF
  and owner checks as answer, confirm and settings. No schema change.
- Test added for role gates, validation, confirmation rules, question
  unlinking and do-not-call removal. `npm test` 70 of 70 passing.

### Call Desk v1.2.1 — review fixes and automated answers, November 10, 2026
Built with Claude Fable 5.2 after a review of the 1.1.0 and 1.2.0 work. Pushed
to `main`.

**Fixed**
- **Do-not-call has its own table.** `calldesk_dnc` holds one entry per
  do-not-call call. Deleting that call, or editing it to another outcome, no
  longer lifts the flag; the desk says the flag is still on. Only an owner
  lifts one, from the new **Do-not-call list** panel on the cheat sheet (two
  clicks). A lifted entry is kept with who lifted it and when. Marking the same
  call do-not-call again brings its entry back.
- **Matching is less brittle.** Business names are compared without case,
  punctuation, a leading "the" or a trailing LLC/Inc/Co/Corp/Ltd, so "Strawn
  Diner" matches "The Strawn Diner, L.L.C.". Phone matching is still the last
  ten digits. A second phone line with a differently spelled name still gets
  through; that needs a person to notice.
- **A match takes the dial button away.** With the red banner up, "I'm ready,
  dialing" is disabled, and "Call again" is hidden on flagged rows in the log.
- **A call logged against a flagged number is kept, not refused.** Refusing it
  would only hide the record. The save succeeds, the notes get a `[DNC HIT]`
  first line, and the caller is told it was flagged.
- **"Called before" covers the whole log.** `GET /api/portal/call-desk/lookup`
  counts every earlier call by phone or exact business name; the page no longer
  relies on the newest 500 rows alone. The banner also shows the last
  "Best time / direct line" entry.
- **Log search covers the whole log.** Two or more characters run
  `GET /api/portal/call-desk/calls/search` (business, contact, decision maker,
  email, phone digits; newest 200 matches).
- **No double-booking.** A booked save or edit is refused when another booked
  call already holds that consult time. The call sheet warns as soon as Time A
  or Time B matches a booked consult.
- **Find-out retries can't lose a question.** The retry key is tied to the
  exact question. A different question always gets a new key. A failed save
  leaves one note line however many retries, and it is removed once the
  question is queued.
- **The script uses the signed-in person's first name** instead of a
  hard-coded "Scotty", so anyone with desk access can make calls.
- **Server errors are logged with their name, code and message** (no request
  body), so a database timeout can be told apart from a bug in the Render log.
- Smaller: answer, relay and confirm routes check the id format; the opener asks
  about "getting {business} a website" when there is no site; "twelve years"
  became "since 2014"; the desk version is defined once (`VERSION` in
  `lib/call-desk.js`) and filled into the page.

**Added: automated answers**
- "Someone picks up" has a new **Automated system** option leading to steps
  for a phone menu, an AI receptionist or bot, call screening, and a live
  answering service, plus two dead ends (no voicemail, disconnected or wrong
  number).
- No new outcome type. Dead ends save as "No contact" with a note. A
  disconnected or wrong number is tagged `BAD NUMBER` in the notes, and the
  "Called before" banner turns red for that phone number on the next attempt.
- Rule written into the script: never use an emergency or after-hours service
  option to reach a person.

**Schema**
- Additive only: `calldesk_dnc` and two indexes. The schema file also backfills
  entries from do-not-call calls logged before 1.2.1. It runs with the rest of
  the portal schema on first use after deploy and is safe to re-run; a lifted
  flag stays lifted.

**Validation**
- `test/call-desk.test.js` grew from 8 to 13 tests: flag survival and lifting,
  the backfill, the double-booking guard, lookup and search (including a
  literal `%`), version injection, script-step integrity and name matching.
- The real `public/call-desk/app.js` was also driven in jsdom against a stubbed
  API as both roles: do-not-call block, bad-number banner, lookup upgrade, the
  automated-answer steps, slot warning and both find-out retry cases.
- `npm test` in the cloud workspace used for this change: 82 of 85 passing. The
  3 failures are Satori tests that also failed there before any change, because
  the bundled Satori app could not be installed in that workspace (Node 22
  against the required Node 24). They were not re-run on Node 24.

**Not done (recommendations only)**
- Email to Mike on a booked consult or a new find-out, and a dated callback
  queue. (Both shipped in 1.3.0, below.)
- Send-info tracking, lead-list import, real consult slots with a calendar
  invite, call statistics, soft-delete for calls.
- Reading prices from `lib/services.js` instead of the two hand-kept copies.
- Self-serve password reset.
- The page still polls the full state every 20 seconds.

**Commit identity**
- Commits from this change are authored as `mike@ahernai.com`. Earlier commits
  keep the address they were made with; history was not rewritten. The Windows
  working copy needs its own `git config user.email` change for future commits
  made there.

### Call Desk v1.3.0 — owner alerts and follow-ups, November 10, 2026
Built with Claude Fable 5.2. Pushed to `main`.

**Email alerts to the owner**
- A booked consult and a new find-out each send one email. The booked email
  carries the time, the prospect's details and the notes, and its reply-to is
  the prospect's address when a usable one was recorded, so replying sends the
  confirmation. The find-out email carries the question and its due date.
- It uses the same mail settings as website lead notifications
  (`lib/notifications.js`, new `createMailer`). The recipient is
  `CALLDESK_NOTIFY_TO` when set, otherwise `LEAD_NOTIFY_TO`. The sender is
  `CALLDESK_NOTIFY_FROM`, otherwise `LEAD_NOTIFY_FROM`. No new required setting.
- Alerts are best effort. They are sent after the save commits, retried once
  after 30 seconds, and never fail or delay a save. A replayed save does not
  send again. There is no outbox table, so an email lost on both attempts or
  across a restart is not re-sent; the desk and the portal Overview remain the
  record.
- The owner's Desk settings panel says whether alerts are on. They are off
  whenever mail is not configured on the server.
- **Not verified in production:** whether the Render service has mail
  configured was not checked from the workspace that made this change. Check
  the alerts line on the cheat sheet tab after deploy.

**Follow-ups**
- The call sheet has a **Follow up on** date. It applies to Call back, Send
  info, Left voicemail and No contact. A Call back saved without a date gets
  the next business day (Central time).
- A new **Follow-ups** tab lists everyone due another call, grouped as Overdue,
  Today and Coming up. The tab badge counts overdue plus today. Each card has
  Call now (loads the call sheet), Move to the next business day, and Done.
  Owner and employee can both move and close them.
- Logging any new call to the same phone number or the same business name
  closes that prospect's open follow-up. Deleting a call removes its
  follow-up. In the owner's Edit panel a date sets or reopens one, a blank date
  closes it (Call back gets the default instead), and changing to an outcome
  that needs no follow-up closes it.
- The call log shows each row's open follow-up date.
- New routes: `POST /api/portal/call-desk/followups/:id/done` and
  `PUT /api/portal/call-desk/followups/:id`, behind the desk's session, CSRF
  and role checks. `:id` is the call id.

**Schema**
- Additive only: `calldesk_followups` and one index. The schema file backfills
  a follow-up, due the day after the call, for each earlier Call back whose
  number has not been called since. Those will show as overdue on first load
  and can be closed with Done. Safe to re-run; a closed follow-up stays closed.

**Validation**
- `test/call-desk.test.js`: 16 tests (3 new) covering alert content, reply-to
  rules, no alert on replay, a failing mailer not blocking a save, follow-up
  defaults, date validation, auto-close, move and done, edit rules, delete
  cleanup, role gates and the backfill.
- The real front end was driven in jsdom as both roles: badge count, grouping,
  do-not-call cards without a Call now button, move and done requests, Call now
  loading the sheet, the Call back date default, and the alert status line.
- `npm test` in the cloud workspace: 85 of 88 passing. The same 3 Satori tests
  fail there for the reason given under 1.2.1.
- No one has used 1.2.1 or 1.3.0 on the live site yet, and the Render deploy
  was not confirmed from that workspace.

**Not done (recommendations only)**
- An overdue reminder email for find-outs and follow-ups.
- Send-info tracking, lead-list import, real consult slots with a calendar
  invite, call statistics, soft-delete for calls.
- Follow-up counts on the portal Overview card.
- Reading prices from `lib/services.js`; self-serve password reset.

### Employee portal view — October 27, 2026 (later)
- The **Hosaka** nav link is now owner-only, like Relay, Site visits and
  Crew Room. Employees see **Overview, Satori, Call Desk, Settings, Get help**.
  Their overview shows a Call Desk shortcut where owners see the Relay card.
  Hiding a link is not access control: Hosaka has its own sign-in, and Site
  visits and Crew Room already return 403 to non-owners on the server.
- New `npm run portal:role`. Run it with no variables to list every portal
  account's email, name, role and activation status (never hashes or
  sessions). Run it with `PORTAL_USER_EMAIL` and `PORTAL_USER_ROLE` to change
  one account's role and sign that account out everywhere.
- Test added: an employee's nav and overview, and owner-only routes returning
  403 to employees. `npm test` 69 of 69 passing.

### Outstanding setup (not done in code)
1. **Render:** add the custom domain `calls.ahernai.com` to the website service.
2. **GoDaddy DNS:** add a `CNAME` record for `calls` pointing at the service's
   `onrender.com` host, then let Render verify it and issue the certificate.
3. **Scotty's account:** in the Render shell for the website service, run
   `PORTAL_USER_EMAIL=<his email> PORTAL_USER_NAME=Scotty PORTAL_USER_WORKSPACE=scotty PORTAL_USER_ROLE=employee npm run portal:setup`
   and send him the one-time link it prints. It expires after 24 hours.
4. **Desk settings:** sign in as owner, open Cheat sheet → Desk settings, and set
   availability, consult length and Scotty's callback number.

## Security maintenance — November 2, 2026

The five Render Node services are deployed on patched runtimes. Successful
deployments, runtime logs, and public health/startup checks were verified.
All six checked dependency graphs (five services plus bundled Satori) report
zero npm audit findings at the tested lockfiles; this is not a guarantee against
undisclosed vulnerabilities.

| Render service | Verified Node runtime | Live security revision |
| --- | --- | --- |
| Main website | 24.22.1 | `09a29ad` |
| Standalone Satori | 24.22.2 | `b4cb61c` |
| Dende | 24.22.2 | `f60d499` |
| Family chore app | 22.23.4 | `258e541` |
| Token Climb | 24.22.2 | `62ff8dc` |

[Satori PR #1](https://github.com/MikeDaddy84/satori/pull/1) is merged.
Production uses a security-only revision based on its previously live commit;
unrelated calendar schema changes were not deployed. Its dependency audit fell
from 26 findings to zero. The main-branch suite passed 94 tests and the
production-baseline suite passed 91, plus eight Chicago timezone checks.
Linux CI and Docker verification passed. Calendar recurrence handling was
adapted to the patched parser; production session secrets and trusted proxy
addresses are validated.

[Dende PR #4](https://github.com/MikeDaddy84/personal-ai-assistant-dende/pull/4)
is merged and deployed. Its audit fell from 38 findings to zero. Validation
passed 124 tests, including a real loopback WebSocket exchange, typechecking,
lint (no errors), production build, and isolated migration/repeat-migration
checks. No SQL migration was added by this patch.

[Token Climb PR #2](https://github.com/MikeDaddy84/token-climb/pull/2)
is merged and deployed. It removes 34 dependency findings, including unused
Jimp development tooling. The isolated SQLite startup test checks the
homepage/CSP and unauthenticated API rejection. CI and audit passed; the live
homepage returned 200 and the unauthenticated state API returned 401.

[Website PR #6](https://github.com/MikeDaddy84/ahern-ai-solutions/pull/6)
is merged and deployed. The website and bundled Satori now both have zero audit
findings. Runtime updates include Express, body-parser, proxy-addr, qs, and
Nodemailer. The bundled Satori update preserves its existing features and
portable scripts. Both graphs are audited by CI. The production builds,
94 bundled Satori tests, eight timezone checks, and Linux CI/Docker verification
passed. Website assertions passed locally, but two existing Windows temporary
SQLite cleanup hooks reported file locks; the unchanged suite passed on Linux.
The deployed website health endpoint returned 200 with its database connected.

[Family chore app PR #16](https://github.com/MikeDaddy84/ahernfam_chores/pull/16)
is merged and deployed. It pins the patched runtime and removes the remaining
14 moderate audit findings through compatible tooling updates. Linux CI passed
the test/build/typecheck/lint/audit checks, and the deployed health endpoint
returned 200. Existing Windows SQLite cleanup failures were not treated as
passing tests or used to weaken the Linux checks.

**Droplet verification completed:** the running kernel is `6.8.0-147-generic`;
Docker, nginx, Tailscale, and AppArmor are active; both RustDesk processes run;
no reboot is pending; the package audit and failed-unit list are clean.
Automatic Ubuntu security updates and both apt timers are enabled. Public SSH
was unreachable on both public addresses while Tailscale SSH worked.
RustDesk HTTPS returned 200. Tailscale 1.104.4 remains available over installed
1.104.2; installing this additional package update requires sudo authorization
and was not completed in this pass. No Ubuntu release upgrade was attempted.

**Recovery verified:** weekly DigitalOcean backups remain enabled, with an
October 28 recovery point visible. The verified October 26 private archive was
copied off the Droplet into restricted private storage outside all repositories
on November 2. Its SHA-256 matches the server export. Isolated recovery restored
and byte-verified 73 regular files, and the restored SQLite database passed its
integrity check. Six links remain in the archive but were not materialized on
Windows. A valid fixture and deliberately bad checksum also tested the verifier.
The transfer used the existing authenticated encrypted SSH connection after
new Bitwarden signing requests were refused; no Bitwarden client private key
was exported. This verifies archive/file/database recovery, not a booted
replacement-server restore. An interactive RustDesk session was not performed.

**Inventory scope:** the visible DigitalOcean account has the known Droplet,
no App Platform apps, and no Kubernetes clusters. Render inventory includes
the five Node services above and two Python services. No PHP workload was
identified by these provider checks or the prior host/container inventory.
This does not cover every custom filesystem path or unconnected host.
Dende's separately documented host-native installation requires its own
runtime and deployment verification; updating Render does not update that host.

Unrelated local website edits were preserved. Credentials, recovery archives,
database fixtures, and private maintenance scripts remain outside this repository.

## Node.js security update — October 24, 2026

**Repository upgrade merged and website production runtime verified.**
[PR #5](https://github.com/MikeDaddy84/ahern-ai-solutions/pull/5) merged at
`4853f03a528a13e7793f8f11262a3da16b8382e3`. Root and Satori version files select
Node 24.22.1, both package manifests and lock metadata require
`>=24.22.1 <25`, and both Satori Docker stages use `node:24.22.1-alpine`.
Startup logs now include the running Node version. The Satori Docker context
excludes host dependencies, generated output, environment files and local
databases.

The [Node.js October security advisory](https://nodejs.org/en/blog/vulnerability/october-2026-security-releases)
identifies CVE-2026-111497 in native Brotli decoding and the patched releases
22.23.4, 24.22.1 and 26.12.1. Node 20 is end of life. Updating npm packages alone
does not replace the native decoder. Outbound fetching and dependencies can
invoke Brotli even without a direct application-level call.

**Validation:** the
[Linux runtime workflow](https://github.com/MikeDaddy84/ahern-ai-solutions/actions/runs/40066765325)
passed both production builds, all 61 website tests, all 90 Satori tests, eight
Chicago time-zone checks, and a Docker build whose runtime was verified as
`v24.22.1`. The merged commit's workflow also passed. On Windows, the
checksum-verified official Node 24.22.1 runtime passed both builds and all
90 Satori tests; the website's assertions passed but its existing cleanup step
could not delete an open temporary SQLite database. The tests were left
unchanged; Linux verification passed without that cleanup error.

**Production status:** Render's live deployment at commit `67849e3` succeeded
on October 24. Its startup log explicitly reports **Node v24.22.1**, followed
by a successful database connection. A fresh public `/health` request returned
HTTP 200 with the database configured and connected. This verifies the patched
runtime is running on the website, beyond repository and CI evidence.

At the October 24 review, the separate standalone Satori service still used
Node 20. That outstanding work was completed on November 2: its separate
repository and live security-only deployment now use Node 24.22.2, as recorded
above. Changes to this website's bundled copy do not deploy the separate service.

**Separate provider-notified server:** the targeted inventory found no affected
Node.js/PHP runtime in host package/process/common-path checks, and `node`,
`nodejs` and `php` were absent from both running containers' PATH. This does
not cover inaccessible/custom paths, stopped containers or embedded libraries.
No Node/PHP runtime patch was indicated for that server by these checks.

DigitalOcean's dashboard confirmed weekly backups and four listed recovery
points on October 24, the newest dated October 21. This establishes recovery
point availability, not a replacement-server restore test. Private keys remain
in Bitwarden, and backup material and private configuration stay outside this
public repository.

**October 26 Droplet maintenance:** authenticated SSH access was established,
and the user launched the prepared root-owned maintenance script through sudo.
A fresh, private backup on the Droplet was verified before any package updates:
all seven persistent files matched the extracted copy, and the restored SQLite
database passed its integrity check. Both original containers restarted.
The initial verifier stopped safely before updates because checking SQLite
could change the copied shared-memory file before its byte comparison. The
corrected verifier compares every file before opening any copied database.
A synthetic WAL-mode database reproduced the problem; the corrected verifier
passed and also rejected a deliberately corrupted copy.

The ordinary Ubuntu upgrade completed: **27 packages upgraded, no additions
or removals, and no packages kept back**. This included nginx, Docker and the
distribution's Brotli library. Package consistency, nginx configuration,
required services, original container image IDs and the RustDesk HTTP endpoint
passed before reboot. No container image was pulled or replaced. The graceful
reboot was issued at approximately 1:49 p.m. Central on October 26. Afterward,
RustDesk HTTPS returned 200 and TCP ports 21115, 21116 and 21117 accepted
connections over the private network. The separate Render website health
endpoint also returned 200 with its database connected.

**October 27 health check:** fresh requests to the main website health endpoint
and RustDesk HTTPS both returned HTTP 200; the website database was connected.
The final SSH check was attempted in the chat's terminal, but Bitwarden refused
the signing request and SSH exited with `Permission denied (publickey)` before
any server verification commands ran.

**Post-reboot verification completed November 2:** the running kernel, required
services, both RustDesk processes, package audit, and reboot state were checked
successfully. The October 26 archive also has a verified off-server copy and
isolated file/database recovery test, as recorded above. An interactive
RustDesk session and booted replacement-server restore remain unperformed.
Private backups and maintenance logs remain outside this repository.

The final read-only check can be run after SSH login in the chat's terminal
panel, whose output can be inspected directly:

```bash
uname -r
uptime
systemctl is-active docker nginx tailscaled apparmor
ps -C hbbs,hbbr -o comm=
test ! -e /var/run/reboot-required && echo NO_REBOOT_PENDING
dpkg --audit
apt list --upgradable
```

The post-reboot checks above were completed successfully on November 2.
One newer Tailscale package remains available, as noted in the current status.

**Dependency follow-up completed November 2:** the October audit's 17 findings
were historical. Fresh audits, compatible dependency changes, and tests were
completed for both Satori copies and the other Render Node applications. All
six checked dependency graphs now report zero findings at the tested lockfiles;
see the current maintenance record above.

Work was isolated in a managed checkout on `codex/node-security-update`.
The active project checkout's unfinished backup-script changes and untracked
files were preserved. No credentials or production data were committed.

## Relay owner portal entry — October 22, 2026

The signed-in owner's portal navigation and overview now include **Relay**, the
AhernAI lead-generation workspace, linking to
`https://hosaka.ahernai.com/relay/` in a new tab. Preview and non-owner accounts
do not receive either link. Satori and the other portal tools retain their
existing destinations.

This website change contains only the owner-visible entry points. Relay's
application source remains in its separate private repository, and campaign
data stays outside this public repository. The destination uses Hosaka's access
controls; a website portal session does not replace its authentication.

The website production build and all 61 website tests pass, including Relay role
visibility, preview exclusion, and safe new-tab attributes.
[PR #4](https://github.com/MikeDaddy84/ahern-ai-solutions/pull/4) was merged into
`main` at `4381908`, the branch used by the documented Render auto-deploy flow.
The signed-in live owner portal was verified on October 22: both the Relay
navigation item beside Satori and the overview link appear with the intended
destination. This confirms the portal change is live. Relay operating records
are maintained separately in its private repository. This follow-up changes
documentation only; no application tests were repeated.

## PHP security advisory review — October 21, 2026

The [PHP security advisory](https://www.php.net/archive/2026.php#2026-10-21-5)
confirms CVE-2026-109618 and CVE-2026-109619 and the fixed releases
8.5.12, 8.4.27, 8.3.36 and 8.2.35. These affect PHP request handling;
a broadcast notification alone does not establish that this website is affected
or compromised.

**Repository findings:** the website declares Node.js/Express and starts with
`node server.js`. Satori declares Node.js/Fastify; its Dockerfile uses
`node:20-alpine` for both stages. A read-only review of tracked local source,
filenames, manifests and lockfiles at application commit `2ada4c1` found no PHP
source files, Composer manifests or PHP runtime configuration. The current
GitHub `main` website/Satori manifests, server entry point and Satori Dockerfile
were also checked and confirm the same runtime choices. Existing deployment
documentation identifies Render hosting. No PHP remediation was identified
for these declared application stacks.

**Scope and remaining checks:** this was a repository review, not a production
host/package audit or a DigitalOcean account inventory. Other servers,
containers, CMS installations, hosting panels and appliance packages remain
unverified. No PHP updates, server restarts or infrastructure changes were
performed. Only this documentation was changed; application tests were not
needed for the documentation-only update.

**Recommended action for any PHP installation found elsewhere:** install an
updated package/image containing both fixes, restart affected workers or
redeploy containers, and verify the PHP used by the web service (a CLI version
alone is insufficient). Confirm vendor backports against the two CVEs rather
than relying solely on the version number. PHP 8.1 and older receive no normal
upstream release updates; the advisory additionally provides minimal source
backports for 7.4, 8.0 and 8.1 and notes vendor/LTS fixes. Upgrade to a supported
branch where practical. Interim restrictions do not replace a patched runtime.

## Phone-agent scope and discovery — October 7, 2026

Published: PR #3 was merged on October 7 at 15:21 UTC after explicit owner
approval. The approved commit `eca44d8` reached main by a normal fast-forward
push after the merge connector failed. The live phone-agent page was verified
to show the revised Receptionist and Manager cards and the automation/order
FAQs; the active Windows checkout and unrelated local work were preserved.

Post-call email alerts now include the full transcript in the message, a text
attachment and a playable MP3 recording when Retell provides them. The existing
private alert service was updated and verified healthy. Missing or oversized
recordings are reported explicitly, with a recording link when available.
Fifty offline checks passed, and a labeled preview of the owner's supplied test
call reached the owner mailbox with both attachments verified and Gmail audio
playback checked. A new incoming call remains the final automatic-flow check.
Private sending code, credentials, call content and recordings remain outside
this public website repository.

Level 2 Receptionist now includes routine front-desk duties and the supporting
automation/integration work within the agreed scope, without an extra AhernAI
automation/build charge. Restaurant order-taking, appointment changes and
customer-record updates are examples. Calendar and CRM duties can be combined.
Named software compatibility, including direct Toast order submission, is
verified during setup; it is not automatically an additional fee or a promise
of universal application support.

Level 3 Manager is discussed when a caller raises difficult/disgruntled callers,
employee coordination or supervisory needs, or explicitly asks about the tier.
It adds approved complaint, policy, escalation and staff-coordination workflows.
Financial decisions, staffing approvals, employment decisions and exceptions
remain human. Prices, setup fees, minutes and overages are unchanged.

The [portable knowledge library](knowledge/phone-agents/README.md) contains eight
separate industry records, JSON sources, Retell text exports, shared pricing and
a deterministic validator. Content version 2.0.0 replaces forced three-level
discovery and the old calendar/CRM connection quotas. Match the business, ask
one useful question at a time and recommend the lowest suitable plan as soon as
the need is clear.

All nine existing AhernAI KBs were updated in place in Retell, with superseded
source documents removed after replacement verification. Jaylene **V32** and
Hideo **V4** are published; Jaylene's handoff selects Hideo V4, and the main
number selects Jaylene's latest published version. Her fixed greeting is:
“Thanks for calling! This is Jaylene. How can I help you today?”
Routine surname/business-name repetition is suppressed. Model and voice
choices were preserved; KCS and Alfred were outside this update.

Validation: eight canonical records and 11 deterministic exports passed
consistency checks. Retell text tests covered restaurant pickup ordering,
Toast uncertainty without an assumed surcharge, exact Level 2 pricing,
message-only Level 1 fit, conditional Manager discovery, and Hideo's combined
booking/CRM explanation. All five website route tests passed; the updated
package page was visually inspected on desktop. Initial route testing lacked
the temporary copy's Three.js static files; restoring that dependency resolved
the environment-only failure.

The supplied live-call transcript informed the changes. New live audio,
actual transfers, interruption timing and acoustic throat-clearing were not
tested. Both prompts prohibit invented vocal effects. No customer Toast,
ordering, payment, booking, CRM or employee-system integration was built.
Full live prompts, call audio and private operational configuration are kept
outside the public repository. See
[deployment details](knowledge/phone-agents/deployment/retell.json).

Node/Express site for Ahern AI: managed AI phone agents, AI automation, custom
PCs, private local AI systems, websites and custom tools, and networks and
cabling, based in Gordon, TX.

## Private site visits — October 5, 2026

Owners can open **Site visits** beside Satori in the signed-in portal, at
`/portal/visits`. The report shows today, the last 7 and 30 calendar days,
all recorded history, a 30-day bar chart with an expandable daily table,
and the ten most-viewed pages in the last 30 days. Dates use UTC and include
today. Refresh reloads the report from the existing website Turso database.

These are **page views, not unique people or sessions**: repeat loads count
again. Existing history is reused; no visitor IDs, new analytics cookies,
third-party services, schema changes, dependencies, or secrets are added.
Portal/login/API/inquiry-dashboard/health paths are excluded. Script blockers
can prevent counts and automated traffic can be included. Query strings are
omitted from displayed page names. No individual browser or referrer records
are exposed by the report.

Authorization is enforced on the server with the existing portal session:
only owner accounts can read the report. Other account roles receive HTTP 403,
anonymous visitors are redirected to login, and the preview has no report link.
Responses are non-cacheable and excluded from indexing. An unavailable database
shows an HTTP 503 retry state rather than misleading zero counts.

Validation: all 10 dashboard/portal tests passed, including date boundaries,
zero-filled days, escaped page names, empty data, owner-only access, and outages.
The production build passed. Headless Edge checked 320, 390, 768, and 1440px in
both themes, including daily-table expansion: no horizontal overflow or page
JavaScript errors. Light/mobile and dark/desktop screenshots were inspected.
Local sample screenshots are in `output/site-visits-review/` and are not published.

Published application commit `ef5b3fe` through GitHub main / Render auto-deploy.
Live checks confirmed the new portal version, exact deployed dashboard CSS,
anonymous redirect to login, non-cacheable report responses, no preview report
link, and a connected analytics database. Production owner sign-in and actual
historical counts have not been verified in this session.
No additional setup is expected when the website analytics database and owner
portal account are already configured. Unrelated local backup work is excluded.

## AI phone agents — live, October 2, 2026

Mike approved the reviewed update for production on October 2, 2026. That
release made managed AI phone agents the lead offer at [ahernai.com](https://ahernai.com).
The approved website commit `b3511f8` was fast-forwarded to GitHub `main` and
published through the existing Render automatic deployment workflow.

The October homepage invited visitors to call Jaylene, the AI receptionist,
at **(254) 693-4919** and ask for Hideo, the AI manager. The demonstration
explained the difference between trying the agents and subscribing.

**Homepage and mobile-menu refinement (October 2):** at Mike's request,
commit `7a9e2c5` restored the original homepage below that phone-agent
introduction: “Get found. Get leads. Get time back.” and the five-service
chooser, founder background, service cards, work examples, general process,
FAQ, and consultation form. The restored headline was an H2, leaving one H1.
The top invitation linked to the dedicated service page for the comparison and
managed process.

The October mobile-menu phone entry read **Call**, with an accessible label
identifying Jaylene and the number. Menu items can wrap within their grid
columns, overriding the general no-wrap telephone rule that caused overlap.
The fix applies to the homepage, shared service/blog pages, and PC Builder.

**Refinement validation:** production build and all 16 targeted route,
contact, and planning checks passed. Headless Edge checked the homepage,
phone-agent page, and PC Builder at 320, 360, 390, 412, 540, 820, 1100, and
1440 pixels in both themes (48 page/viewport/theme combinations), including
the open menu. No menu text escaped its link box and no page scrolled
horizontally. Keyboard menu opening/Escape, restored content, package
navigation, legacy bookmarks, and inquiry prefill passed. After Render
deployed, the same checks passed live at 390px and 1440px in both themes.
An uncached production GET also returned HTTP 200 and confirmed the phone-agent
introduction, restored homepage, and shortened mobile Call link in the served HTML.
No production inquiry was submitted. Screenshots and results remain local
in `output/mobile-home-review/` and `output/mobile-home-release/`.

The dedicated page is `/services/ai-phone-agents`, with package comparison at
`#packages` and individual `#answering`, `#receptionist`, and `#manager` anchors.
Phone inquiries use **phones@ahernai.com**; general inquiries retain
**hello@ahernai.com**. Navigation, footers, homepage metadata/structured data,
sitemap, contact interest validation/prefill, and anonymous service events include
the new offer. Existing services, sign-in, and PC Builder remain accessible.

| Package | Monthly / agent | Setup / agent | Included minutes | Additional minute |
| --- | ---: | ---: | ---: | ---: |
| Answering | $349 | $750 | 300 | $0.75 |
| Receptionist | $549 | $1,250 | 500 | $0.75 |
| Manager | $749 | $1,750 | 700 | $0.95 |

Prices follow Mike's supplied October 2 brief. No newer conflicting phone-agent
pricing was found in the project. Full inclusions and terms are in
`content/services/phone-agents.html`, with regression checks for prices and
package boundaries. The homepage links to that comparison. Prices are USD
per agent before applicable taxes, with setup and usage charges. Receptionist
includes one standard calendar OR CRM integration; Manager includes two standard
integrations total. Financial decisions and policy exceptions stay with the
business owner/team. Every additional agent has its own fees and minute allowance.

**Initial release validation:** the production build passed (both commands behind `npm run build`
were run directly with Node). All 16 targeted route, contact, and planning checks
passed. The full root suite passed 83 checks, including 25 existing local backup
checks; the sole failure was the previously documented Windows EPERM temporary
database cleanup hook in Crew Room, after its behavior checks passed.

Headless Edge checked both new page layouts at 320, 390, 768, 820, 900, 1024, 1100,
and 1440 pixels in light and dark themes: no horizontal overflow, duplicate IDs,
broken local anchors, or page JavaScript errors. Keyboard skip/menu/FAQ behavior,
focus visibility, theme persistence, package-to-inquiry navigation, 31 internal
destinations, and new secondary-copy/button contrast were checked. Mocked form
tests cover failed persistence, offline retry, and durable success. Screenshots
and local QA results are in the uncommitted `output/phone-agent-review/` folder.

**Initial production verification:** the homepage, dedicated service page, new styles,
browser script, and sitemap returned HTTP 200. Published homepage/CSS/script
content matched the approved commit. Headless Edge verified both pages at
1440px and 390px in light and dark themes, all three monthly prices, telephone
links, navigation, and absence of horizontal overflow or page JavaScript errors.
The mobile package link selected AI phone agents in the existing contact form.
No production inquiry was submitted. Release screenshots and results remain
local in `output/phone-agent-release/`. The build/test results above apply to
the initial approved application source. The refinement above has its own
validation record. Hosting, DNS, and secret configuration remain unchanged.

**Still unverified:** no actual phone conversation or Jaylene-to-Hideo transfer
was tested. No production inquiry was submitted. The local preview intentionally
has no production database or email credentials. No hosting changes, migrations,
new dependencies, or secrets are required. Unrelated local backup/recovery edits,
their README section, tests, and output files are excluded from this release.

## LinkedIn banner — September 24, 2026

A LinkedIn personal-profile banner is available at
[`public/images/ahern-ai-linkedin-banner-v1.png`](public/images/ahern-ai-linkedin-banner-v1.png).
It was recreated from the supplied screenshot with the built-in image-generation
tool, retaining the metallic A/circuit motif, blue smoke, orange fire, and
AHERN AI name. The layout leaves atmospheric space on the left and places the
complete logo and name slightly right of center.

The PNG export is 1584 × 396 pixels (4:1), about 1.43 MB, matching
[LinkedIn's recommended cover dimensions](https://www.linkedin.com/help/lms/answer/a568217)
and staying below its 8 MB limit. The generated composition was visually checked;
the export crops background above and below before resizing. Uploading and
checking the actual profile display in LinkedIn remain manual setup steps.

Generation brief: recreate the screenshot's artwork as a clean wide banner,
preserve the metallic A and three circuit traces, blue/orange atmosphere and
exact text "AHERN AI", keep all branding away from edges, and omit browser UI.
No website page references this asset yet.

## Networks & Cabling — September 23, 2026

Networks & Cabling is the fifth service, alongside automation, custom PCs,
private AI, and websites/custom tools. The dedicated page is
`/services/networks-cabling`. It covers switch installation and configuration,
Ethernet testing and troubleshooting, copper and fiber termination, labeling,
and documentation.

**Quote policy:** inspect the existing setup on site first, then provide a written
quote for the agreed equipment, materials, labor, testing, and downtime. The
customer approves the quote before installation or repairs. Any assessment or
travel charge is agreed before the visit. No fixed package price or online
networking estimate is published; follow-up support is scoped separately.

The September release added Networks to the homepage, desktop and mobile
navigation, footer, planning guides, sitemap, and structured data. Networks
replaced Blog in the desktop header. Network assessment links select
Networks & cabling in the contact form, with prompts for site location,
equipment, and connection needs. Contact validation and service analytics
accept the offer.

**Validation:** production build passed. The root suite passed 55 checks; the
Crew Room cleanup hook failed with the previously documented Windows EPERM
file-lock error after its behavior checks passed. Journey checks cover all five
service routes, page metadata, sitemap inclusion, links, assessment-first copy,
and absence of fixed pricing on the networking page. A regression check covers
network inquiry prefill, submission payload, backend validation, and analytics
acceptance. Headless Edge checks at 1440, 900, and 390 pixels found no horizontal
overflow on the homepage or new service page and verified the assessment CTA
selects the correct service. No test inquiry was sent to production.

The active D: checkout was synchronized before editing. Changes use the existing
GitHub main / Render automatic deployment workflow. Unrelated local output files
are preserved and excluded from the commit. No database migration, new secrets,
or hosting configuration is required.

**Production verification:** Render deployed source commit `2d7864b`. The public
homepage, new service page, and sitemap returned HTTP 200 with the fifth service
present. The live page contains the assessment-before-quote policy, and a phone
browser verified that its CTA selects Networks & cabling in the contact form.
No production form was submitted.

## GitHub connection — September 21, 2026

The active checkout is `D:\AhernAI\Website`. Its `origin` remote is the public
[`MikeDaddy84/ahern-ai-solutions`](https://github.com/MikeDaddy84/ahern-ai-solutions)
repository, and the local `main` branch tracks `origin/main`. GitHub access was
verified for the `MikeDaddy84` account with administrator and push permission.
Render continues to auto-deploy the website from pushes to `main`; no hosting,
DNS, application, or secret configuration changed during this connection check.
Git's user-level safe-directory list trusts this exact checkout so normal commands
work despite its inherited Windows owner SID. The local untracked `output/`
research folder was preserved and not committed.

Validation: fetched and pruned `origin`, confirmed its default branch and remote
URL, fast-forwarded the active checkout to the current GitHub `main`, and verified
that local `main` and `origin/main` were synchronized before this documentation
commit.

## Crew Room — September 14, 2026

**Current roster:** Trinity (`trinity`) replaces Molly as security specialist, per
Mike on September 14. New posts can address Trinity; Molly is removed from the
recipient list. Existing register entries retain their original recipients. This
changes the roster only; agent connections and permissions remain unchanged.
Validation: the existing Crew Room integration suite passes with the new roster.

The owner portal's **Crew Room** link opens [the live room](https://crew.ahernai.com/)
in a new tab, beside Satori and Hosaka. It uses Hosaka's dark walnut texture, slate
panels, mint controls and Verdana typography, with a responsive phone layout.
Cloudflare Access permits only the approved owner identity and reuses Hosaka's
existing MFA policy, with 12-hour sessions. Portal login does not bypass that gate.
Client, employee, member and public-preview navigation does not expose the link.

The dedicated Cloudflare connector runs on Neb and reaches its loopback Crew Room
service. The connector and origin both validate the Crew Room Access assertion;
the origin verifies its signature, issuer, audience, lifetime and exact owner.
Neb and its internet connection must remain online. The remote and local room use
one register and the existing agent/Discord connections. Morph3us and Jaylene DMs
stay inside the room and synchronize with the owner's existing Discord DMs. Tank
provides deterministic supervisor status; undeployed agents are not shown as live.
Enter posts a message; Shift+Enter inserts a newline.

The earlier `/portal/crew-room` page preserves its separate saved owner register in
`portal_crew_messages` in the existing Turso database. Its banner and participant
links now open the live remote room. Earlier saved notes are not merged into the
live agent register. Existing portal authentication, CSRF checks, workspace isolation,
append/read behavior and backup obligations still apply to that saved register.
No room keys, bot tokens, private DM history or agent runtime files are in this repo.

**Validation:** all 54 website tests and the production build passed. The live
remote browser authenticated successfully, displayed `PRIVATE · REMOTE`, and sent
an Enter-submitted Jaylene DM. Its reply appeared in Crew Room; both messages were
verified in the existing Discord DM and native conversation storage without relay
duplication. All 37 Crew Room checks passed, including signature and claim rejection,
origin checks and refusal to substitute local authentication for remote Access.
Changes were prepared in the isolated Linux checkout of GitHub main; the active
Windows checkout at `D:\AhernAI\Website` should pull before its next source change.
The concurrent Hosaka remote-link update was merged and preserved. After Render
deployed `7a525b4`, the signed-in production portal was verified to link directly
to `https://crew.ahernai.com/`.

**Mobile direction requested by Mike:** Crew Room, Hosaka and Satori should each
eventually have an Android app using the same authoritative records and APIs as its
web counterpart. A phone-created Satori task should be the same task on the web;
do not create independent phone-only databases. Shared sign-in, scoped API access,
stable record IDs, version/conflict handling, offline retry policy and notifications
need deliberate implementation. Cross-app handoffs should reference those stable
records with provenance and authorization. Native apps, offline sync, unified SSO
with Hosaka, and cross-app automations are future work, not delivered by this change.

## Hosaka remote portal link — September 14, 2026

The portal sidebar opens Hosaka at `https://hosaka.ahernai.com/` instead of
its LAN IP address. Mike confirmed that the public address works. Cloudflare
Access permits the configured owner email and requires MFA, with 12-hour
Access and MFA sessions; Hosaka retains its separate login. Portal login
does not bypass Cloudflare authentication. The browser continues to open
Hosaka in a new tab. The HosakaBox VM and its internet connection must be online.

Validation: production build, all eight portal integration tests, and rendered
owner/preview link checks passed. After Render deployed commit `af6c652`, the
signed-in production portal was verified to link to `https://hosaka.ahernai.com/`.
The Crew Room behavior checks passed, but its
Windows temporary-database cleanup reported an EPERM error.

## Maintenance and backups

Update this README on GitHub after each finished project turn, recording
completed changes, decisions, verification, and outstanding setup. The standing
instruction is also recorded in `AGENTS.md` for future work in this repository.

**Backup status:** Encrypted local backups are configured and restore-tested.
The active working copy is now `D:\AhernAI\Website`; do not write to the old
OneDrive checkout. Existing local research and source files were copied to D:
without deleting the original copy.

**Latest attempt blocked:** November 23, 2026 at 8:56 p.m. Central
(2026-11-24 02:56 UTC). The current Windows account cannot read the private
backup configuration or last-success record. The backup exited before creating
a snapshot; no restore, integrity, or retention checks ran. Private-folder
permissions were not changed. Run under the original authorized Windows owner,
or have an administrator explicitly migrate access to the intended account.
The last success verified in this task was September 19 at 9:02 p.m. Central,
about 1561 hours earlier, exceeding the 36-hour limit. Newer backup status cannot
be confirmed until private-folder access is restored. GitHub documentation
publication does not constitute a successful backup. Protection remains local
only; NAS, off-site, offline, database, and secret recovery remain pending.

**Latest verification:** September 19, 2026 at 9:01 p.m. Central
(2026-09-20 02:01 UTC). The scheduled backup succeeded, restoring GitHub main
commit `6472871`. Repository identity, Git/LFS refresh, restored commit and
refs, workspace-file checksums, full stored-data integrity, and the approved
30 daily / 12 monthly retention all passed.

**Freshness recovery:** The preceding recorded success was September 17 at
9:02 p.m. Central, nearly 48 hours earlier and beyond the 36-hour freshness
limit. The September 18 scheduled Codex turn failed because the account had
reached its usage limit. Tonight's verified snapshot restores current coverage.
The September 15 run previously failed for the same reason, before the backup
script executed. The daily 9 p.m. schedule requires available Codex usage as
well as the computer and app running. Moving execution to an independent
scheduler remains a recommendation, not an implemented change.

The GitHub mirror and local workspace are captured separately, so local files
may reflect an older checkout. This documentation update was prepared from the
restored current GitHub main without changing the active working copy.
Application build/tests were not rerun during this backup check. Coverage
remains local only; NAS, off-site, offline, and live database backups remain
pending as detailed below.

Restic 0.19.1 was downloaded from its official release and checked against the
published SHA-256 checksum. The encrypted local repository is outside the
working tree. Its recovery key and private configuration are outside Git and
restricted to the Windows owner and SYSTEM. Keep a separate recovery-key copy
in a password manager or another secure location away from this PC; that step
is still pending.

`scripts/backup-repo.js` refreshes a GitHub mirror including Git LFS payloads,
checks Git integrity, and snapshots the mirror plus tracked and non-ignored
untracked workspace files. Each run restores the snapshot, checks its commit,
refs, and workspace-file hashes, and reads all stored data for integrity before
applying retention. Retention keeps 30 daily and 12 monthly recovery points
(the periods can overlap). A repository-ID check prevents running retention
against the wrong destination. Only this script's tagged backup set is pruned.
Up to three marked restore-check folders are retained locally; earlier initial
test folders remain available for inspection.

A daily Codex scheduled task runs at 9:00 p.m. America/Chicago. The computer,
Codex app, D: drive, network access, and Windows-owner permissions must be
available for it to run. It reports meaningful failures and checks for stale
backups. It is not an always-on NAS job. The schedule is named “Back up Ahern AI
website.”

**Verified:** An encrypted snapshot restored the expected GitHub main commit
and all refs. A second snapshot restored and checksum-verified the local
project files. The restored checkout passed `npm ci`, the production build,
and all 47 root tests. A deliberately incorrect repository ID was rejected
before backup or retention. The restore install also reported existing Satori
dependency advisories (six moderate, two high); no dependencies were changed
as part of backup setup.

**Still pending:** AhernAI-NAS rejects the current Windows share connection,
and Edge is not yet connected to browser control for NAS administration.
NAS replication, a separate off-site/offline copy, live Turso database backups,
secret recovery, ignored source assets, and GitHub issue/PR/release metadata
are not configured. A local D: backup alone does not protect against loss of
this PC. Do not describe the complete recovery plan below as implemented yet.

### Run or inspect a backup

Run from the D: checkout as the Windows owner:

```powershell
node scripts/backup-repo.js run D:\AhernAI\BackupPrivate\config.json
node scripts/backup-repo.js status D:\AhernAI\BackupPrivate\config.json
node scripts/backup-repo.js verify D:\AhernAI\BackupPrivate\config.json
```

Private configuration selects the Restic executable, encrypted repository,
expected repository ID, recovery-key file, working copy, and staging location.
Never commit those private files. `verify` restores into a new isolated folder
and does not change production. `last-success.json` in the private state folder
records the snapshot ID, restored commit, and checkout location. A crashed run
leaves a lock file: confirm its process has stopped before removing that lock.
If recovering on another machine, install Git, Git LFS, Node, and Restic, unlock
the encrypted repository with the separately stored recovery key, and restore
a snapshot into a new directory before checking out and building the project.

### Recommended recovery plan

- Keep dated repository snapshots outside the active working folder and outside
  the GitHub account's failure boundary. Use an encrypted, versioned off-site
  backup destination plus an encrypted external drive disconnected between
  backups. Keep previous snapshots instead of overwriting the only copy.
- Back up the repository daily while development is active and before major
  releases. A proposed starting retention policy is 30 daily snapshots and
  12 monthly snapshots; adjust it to available storage and recovery needs.
- Use `git clone --mirror` against the GitHub repository in a new dated backup
  directory to preserve Git history and refs. If Git LFS is introduced, also run
  `git lfs fetch --all` inside that mirror. Archive the complete mirror and copy
  it to the independent backup destinations. A source-code ZIP download does
  not preserve the repository history.
- A GitHub mirror does not include uncommitted or untracked local work. Back up
  useful local artifacts separately, including the current untracked `output/`
  research files and original source assets. OneDrive synchronization of this
  working directory is useful but does not replace retained, independent
  recovery copies.
- Back up both live Turso databases separately: website contacts/analytics and
  the Satori database used by the portal. Repository history contains the code
  and schemas, not the live records. Agree a database export and restore process
  before treating the entire website as protected.
- Keep Render configuration and GoDaddy DNS/forwarding records in the recovery
  documentation. Store secret values and recovery keys separately in a secure
  password manager or encrypted backup, never in this public repository.
- GitHub issues, pull-request discussions, release attachments, and repository
  settings require separate coverage if they need to be recoverable. A GitHub
  wiki, if used, has its own Git repository and needs its own backup.
- Test a restore into a separate temporary location: check repository integrity
  with `git fsck --full`, verify expected branches/tags and a known commit,
  create a working checkout, then run the build and tests. Test database recovery
  separately using isolated databases. Never point restore tests at production.

References: [GitHub repository backup guidance](https://docs.github.com/en/repositories/archiving-a-github-repository/backing-up-a-repository)
and [CISA backup guidance](https://www.cisa.gov/stopransomware/ransomware-guide).

## Website offers and automation positioning — September 12, 2026

The September homepage introduced website and automation work with “Get found.
Get leads. Get time back.” Website-only projects are an entry service. Website Starter
is $995 for one page, Business Website is $1,995 for up to five pages, and
The Front Door starts at $2,995 for the Business Website plus one defined
automation. Each website package includes two revision rounds within scope.
Optional care is $99/month from launch for hosting, routine maintenance, and
up to 20 minutes of minor edits, with no rollover. A year of care is no longer
included in new project prices; existing agreements keep their terms.
Custom apps retain their separate scope and pricing.

The public offers are in `content/services/web.html`, with matching summaries
and FAQs in `lib/services.js`, `lib/growth.js`, and `public/index.html`.
Historical research and financial-model assumptions are not current quotes.

GoDaddy forwarding for `ahernautomations.com` is configured as a permanent
301 redirect to `https://ahernai.com/services/automation`, without masking.
`ahernai.com` remains the canonical site on Render.

## Stack

- **Server:** Express (Node 24.22.1 or a later patched 24.x), serves the static homepage plus a
  Markdown-backed blog, inquiry delivery, and first-party activity APIs.
- **Database:** [Turso](https://turso.tech) (libSQL) — contact form
  submissions and first-party pageview analytics.
- **Booking:** none — the contact form is the only inbound path.
- **Hosting:** Render (Web Service, free tier).

## Login portal and embedded Satori — September 11, 2026

The website now includes `/login`, `/portal`, `/portal/settings`, and
`/portal/satori`. The website navigation links to sign-in. An explicitly labeled
sample workspace at `/portal/preview` lets Mike review the experience before
production accounts are configured. It uses no real agenda data.

All 59 source files from `MikeDaddy84/satori` at commit
`3ea09a794bf751fdbf063928830830eb3afe909c` are imported under `apps/satori`.
Satori is compiled and rendered inside the website's portal shell. It is not
an iframe, external link, or second HTTP service. Existing task, backlog,
calendar, history, and rollover behavior comes from that source. Adaptations
are listed in `apps/satori/PORTAL-INTEGRATION.md`.

### Account and workspace boundaries

All portal records use Satori's existing Turso database. The additive schema in
`lib/portal-schema.sql` creates `portal_users`, `portal_sessions`, `portal_account_setup`,
`portal_satori_tasks`, `portal_satori_meta`, and `portal_satori_day_log`.
Original `tasks`, `app_meta`, and `day_log` tables are not changed or copied.
Passwords use salted scrypt hashes; session tokens
are random and stored as SHA-256 hashes. Cookies are HttpOnly, SameSite=Strict,
and Secure in production. Sessions expire after 12 hours. Writes check both
origin and a session CSRF token. Sign-in attempts are limited in memory per
email and IP; this assumes the current single website process. Revisit rate
limiting before running multiple replicas.

Each account is bound to one unique workspace key. Every portal agenda query
includes that key, taken from the authenticated account. Inserts use a
server-side default, and task/history/meta keys include workspace ownership.
This applies to direct task changes, history, rollover, backlog pulls,
calendar deduplication, and retention cleanup. Requests cannot select a different
workspace. New accounts require no new database or database configuration.
A worker thread loads Satori services for each active workspace to isolate
calendar and rollover caches. Workers never listen on a port. Requests are
serialized per workspace. Four workers may be active; idle ones are recycled
and stop after five minutes. Revisit memory, durable rate limiting, and
scheduling before scaling beyond a small rollout.

Roles (`owner`, `employee`, `client`, `member`) currently label accounts. They
do not grant access to another person's agenda or to `/leads`. There is no
organization sharing, admin impersonation, invitation UI, MFA, automated
password-reset email, or automatic client provisioning yet. The
operator CLI creates accounts and resets passwords, revoking their sessions.
Changing a user's workspace moves their access; it does not migrate their data.

### Build and verify

Run `npm ci`, `npm run build`, `npm test`, and `npm test --prefix apps/satori`.
The root install also installs Satori's pinned dependencies. The root build
compiles Satori and validates the existing Express site. `npm start` serves
everything from the existing website process. `npm run test:tz-chicago --prefix
apps/satori` checks Satori's DST fixtures in Central Time.

Without configured account storage, login reports unavailable and the preview
still works after a build. Preview task changes are tab-local sample state;
preview history/calendar are empty and daily rollover requires a real workspace.

### Enable on the existing Render service

1. Use build command `npm ci && npm run build`, start command `npm start`,
   `NODE_ENV=production`, and `SITE_URL=https://ahernai.com`.
2. Reuse the **existing Satori database**. Set `SATORI_DATABASE_URL` and
   `SATORI_AUTH_TOKEN` privately on the website service using the values from
   Satori's `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN`. The website's own
   contact/analytics connection is independent and is not a fallback.
   Run `npm run portal:db` to apply and verify the additive six-table schema;
   runtime initialization also applies it idempotently. No new database is needed.
3. Optionally configure `SATORI_WORKSPACE_CALENDARS_JSON` as an object keyed
   by workspace names, with `calendarUrl` / `familyCalendarUrl` per key.
   These are server-only HTTPS feeds. A user without configured feeds does not
   inherit another user's calendars. Per-user database settings are not used.
4. For a new account, set `PORTAL_USER_EMAIL`, `PORTAL_USER_NAME`,
   `PORTAL_USER_WORKSPACE`, and `PORTAL_USER_ROLE` in the private hosting shell,
   then run `npm run portal:setup`. Deliver the returned setup URL privately to
   that account holder. It expires in 24 hours and can be consumed once. The
   account remains disabled until the holder sets a password. Only a hash of
   the setup token is stored; the URL fragment is removed by the setup page.
   Existing accounts cannot be overwritten by this command.
   Alternatively, for operator password resets, set
   `PORTAL_USER_EMAIL`, `PORTAL_USER_NAME`, `PORTAL_USER_PASSWORD` (14–256
   characters), `PORTAL_USER_WORKSPACE`, and `PORTAL_USER_ROLE`, then run
   `npm run portal:user`. Remove the password variable afterward. Never pass
   passwords on the command line or place credentials in committed files.
5. Deploy through the existing Render/GitHub workflow and verify sign-in,
   persistence, and sign-out. New portal accounts start with empty agendas.
   Existing standalone Satori records stay in the original tables. Copying
   Mike's existing records into his portal workspace is a separate explicit
   data migration, not something account creation does automatically.

The existing pre-launch gate still applies before portal login. Remove it only
when the public website is ready. Render sleeping may delay the first request;
check the chosen plan's memory against simultaneous Satori workers before an
employee/client rollout. This Node/Express implementation uses worker threads
and is not a Cloudflare Workers / Sites deployment bundle. Hosting is retained
on Render rather than replacing the site's architecture.

For account removal, revoke sessions and disable/delete the account, then
delete that workspace's rows from all three portal Satori tables as requested.
Do not drop the shared database or delete other workspaces or legacy records.
Deleting an account row alone does not delete its workspace records.

## Service growth implementation — September 2026

The four services offered at the time received equal homepage entry points. Existing pricing anchors,
the PC configurator, and Express/Render/Turso hosting are retained.

- Automation adds scoped Quickstart examples and a capacity-value calculator.
  The calculator subtracts review time and ongoing costs, including optional
  support when entered. It estimates capacity value, not guaranteed cash savings.
- PCs add workload rationale to the final estimate and offer separately quoted
  migration, setup, testing/handoff, and care. Everyday builds keep their own
  inquiry category. No benchmark results or new warranty terms are invented.
- Private AI adds a use-case fit planner, an explicitly preset document-answer
  demonstration, and a paid-pilot → deployment → optional care path. Pilot and
  care pricing require individual quotes.
- Websites add an intake planner and a fictional four-step inquiry demo.
  Standalone website scope remains available. New integrations and improvement
  projects are separate from care.
- `/resources` offers four ungated, printable project checklists. Service-page
  shortcuts make these and the planners accessible without scrolling the page.
- Planner handoffs use tab session storage, expire for form use after 24 hours,
  and appear as editable notes only on the matching service inquiry. No planner
  answers are sent until the visitor submits the form. Optional budget, timing,
  and service-specific context are appended to the stored inquiry and email.
- `/leads` adds stages, sale amounts, direct costs, hours, and outcome notes.
  Saving uses the existing separate Basic credentials and an inquiry-bound
  anti-forgery token. Reload after a process restart to refresh tokens. Totals
  are sale less direct costs, **before labor, overhead, and tax**; unknown values
  stay blank. This is an inquiry tracker, not accounting software.
- `/api/events` accepts only known events and service categories. Stored events
  have no contact fields, answers, visitor identifiers, or query strings. The
  dashboard shows 30-day counts, not unique people or attributed conversions.
  Client blocking and retries affect counts; saved leads are the sales record.

Additive `lead_pipeline` and `site_events` tables initialize automatically.
Existing inquiries appear at stage `new` and gain a pipeline record when edited;
they are never resent by this migration. Include `lead_pipeline` when removing
an inquiry for a deletion request. Activity reporting can be cleared separately.

### Scope and delivery capacity

New monthly automation support scopes name covered workflows and include up to
two hours of support/improvements, with no rollover and additional work quoted.
Website care includes the agreed first year in the project price: $249 allows
30 minutes of minor changes monthly; $399 allows one hour including content
edits. Maintenance, backup coverage, service hours, and extra work belong in the
written scope. Existing signed agreements retain their terms. Budget the first
year's hosting and service obligations in every website quote.

These limits and the individually quoted PC/private-AI add-ons need to be
reflected in each proposal. The older investor model in
`scripts/unit-economics.js` still uses historical assumptions (including 1.5
retainer hours) and does not reserve a website's included care year; it is not a
quote calculator or evidence of the new offers' margins. Use actual delivery
hours and direct costs from the dashboard to revise the business model.

Validation: `npm test` covers planner mathematics, carry-forward boundaries,
inquiry persistence/retries, authenticated status changes, migration, event
storage, service links, and the existing builder/demo flows. Tests use local
databases and mocked email; they do not send production notifications.

## Build studio and inquiry delivery — September 2026 update

The existing Express/Render architecture is retained. Run `npm ci`,
`npm test`, and `npm run build`; start with `npm start`. Use the Node 24.22.1
runtime selected by `.node-version`; package engines allow patched 24.x updates.
The build compiles the embedded Satori client and validates the server/browser
source and the self-hosted Three.js assets.

- `/pc-builder` now has a procedural 3D showroom: representative RTX-style
  graphics cards, motherboard, individually animated DIMMs, case, storage,
  air/AIO/custom-loop cooling, and sealed appliances. Exact manufacturer CAD
  and final compatibility are not implied. Brand/model selection stays in the
  final quote. Models are in `public/builder-models.mjs`; animation, lighting,
  soft shadows, bloom, rotation and motion preferences are in
  `public/builder-scene.mjs`. Libraries are served locally, never from a CDN.
- Editing an earlier compatible answer preserves the rest of the machine.
  Changing the purpose or AI delivery fork resets incompatible answers.
  An edited completed build asks the visitor to confirm the revised estimate.
- URLs now include `#v=1&b=…`; unversioned links still work. Future question
  schema changes must retain a v1 decoder, or explicitly reject old versions.
  Comparisons retain an estimate snapshot in tab session storage; opening
  a saved link uses the current price catalog.
- Dedicated service pages live at `/services/automation`,
  `/services/custom-pcs`, and `/services/local-ai`. The automation walkthrough
  uses clearly labeled preset data and makes no external calls or claims of
  actual client results.
- New contact submissions and email jobs commit in one transaction.
  Request IDs make retries idempotent. Failed writes return 503 and leave
  the form intact. Notification failures remain queued with exponential
  retries, capped at one hour. The worker runs once a minute while the service
  is awake, on startup, and after a successful form submission. A sleeping
  free Render service delays queued retries until it wakes.
- Email delivery is disabled until `LEAD_NOTIFY_TO`, `LEAD_NOTIFY_FROM`, and
  either `RESEND_API_KEY` or SMTP credentials are configured privately.
  Resend uses HTTPS. SMTP requires a host/plan that permits outbound SMTP.
  Sender addresses must be authorized with the provider. SMTP delivery is
  at least once: a crash after provider acceptance can produce a duplicate.
  No production email was sent as part of the automated tests.
- `/leads` shows the latest 100 inquiries, including older records, and their
  notification status. It is disabled until `LEADS_DASHBOARD_PASSWORD` is at
  least 16 characters. Username: `mike`. Use a separate strong password and
  HTTPS in production; do not reuse the pre-launch gate credential. The inbox
  has no tracking, external fonts, or public navigation link.

See `.env.example` for configuration names. Real credentials belong in Render,
never in Git. The additive `contact_receipts` and `lead_notifications` tables
are created on startup; existing contacts are retained and are not retroactively
emailed. For a deletion request, remove the associated notification and receipt
rows as well as the contact and any email copies.

### Inquiry email setup

Google Workspace hosts `mike@ahernai.com`; `hello@ahernai.com` is its public
contact alias. Send website notifications to Mike once, without copying the alias.
The customer address is the notification's Reply-To, so Reply opens a response to
the customer while the sender stays on the verified Ahern AI domain.

The existing Resend HTTPS integration works with Render's free service, which
[blocks outbound SMTP ports 25, 465, and 587](https://render.com/docs/free#other-limitations).
To enable it:

1. Verify `ahernai.com` in Resend using the exact sending DNS records it provides.
   Keep Google Workspace's existing mail-receiving MX records. Do not enable
   Resend inbound receiving or replace the Workspace records.
2. Create a Resend sending API key scoped to the verified domain. In the Render
   service's Environment settings, set `RESEND_API_KEY` privately,
   `LEAD_NOTIFY_TO` to `mike@ahernai.com`, and `LEAD_NOTIFY_FROM` to
   `Ahern AI <hello@ahernai.com>` (without surrounding quotes in the Render UI).
3. Optionally set a unique `LEADS_DASHBOARD_PASSWORD` of at least 16 characters
   to enable `https://ahernai.com/leads`; username is `mike`.
4. Save and deploy. Submit one clearly labeled test inquiry, confirm it arrives
   in Mike's inbox, and verify Reply addresses the test customer. Provider
   acceptance alone does not prove inbox delivery. This test sends an actual
   email and should be done only during the authorized setup.

Pending notifications accumulated since the outbox was introduced will also
send when delivery is enabled. Older legacy contacts without outbox entries
are not emailed. `.env.example` documents the addresses; changing it does not
configure the production service. No mailbox password is needed for Resend.

## Public service pages

Each homepage service card leads to a dedicated page with details, pricing or
quote information, and next steps.

- `/services/ai-phone-agents`: the Jaylene/Hideo call invitation, Answering,
  Receptionist, and Manager packages, full terms, managed setup, and FAQs.
- `/services/automation`: workflow examples, the interactive sample walkthrough,
  all automation packages, and business-specific FAQs.
- `/services/custom-pcs`: gaming, creative and everyday builds, the live estimate
  demo, pricing explanation, and links into the appropriate builder track.
- `/services/local-ai`: use cases, data boundaries, hardware tradeoffs, ongoing
  costs, and a consultation or AI hardware exploration.
- `/services/websites`: website and custom-tool scopes, full existing pricing,
  care plans, and a focused consultation link.
- `/services/networks-cabling`: site assessment, switch and cable work, and a
  written quote before installation or repairs.

The homepage retains the founder introduction, process, general questions, and
contact form. Service consultation links preselect the matching contact interest.
Old homepage hashes for phone packages, pricing, hardware, websites, and the automation demo
forward to their new destinations while retaining query parameters. Pricing,
hardware, and website anchors also retain a homepage service link without JS.

Existing service pricing is unchanged. The relocated markup lives in
`content/services/*.html`, loaded by `lib/services.js`. The sitemap includes all
six service pages, each with its own title, description, and canonical URL.
The existing Express/Render hosting is retained.

## Brand

### Homepage credibility

The founder introduction links to Mike’s biography in `lib/pages.js`. It
covers twelve years in technical work, VoIP engineering at NextLink, and his
progression to KCS VP/CTO in 2022.

`#work-samples` links to the working PC builder and separately labels the two
reference projects as proposed approaches rather than completed customer work.
Mike supplied the photos in `public/photos/`. The homepage uses his white
tower and dual-monitor setup images, plus a WebP crop of his black-and-white
office portrait. The separate motherboard artwork was created
for the homepage. Workshop captions describe the hardware in Mike’s photographs.

The display brand is **Ahern AI**. The registered entity is still Ahern AI
Solutions, and that longer name stays on the copyright line in the footer and
anywhere else the legal name is what's wanted — display brand and legal entity
are allowed to differ.

### The public masthead

The public header and footer pair the original Ahern AI mark with a white
Cabinet Grotesk wordmark in title case. The site’s primary action color is
`#ff7448` on ink navy. The gradient version below remains in the original
brand artwork and social preview.

### Original gradient lockup

The lockup is deliberately **two pieces, not one image**:

- **The mark** is `public/brand/mark.png` — the "A" cropped out of the original
  logo art with its transparency intact.
- **The wordmark** is live HTML text (`.logo-type`) set in Cabinet Grotesk 800,
  uppercase, tracked out to `.17em`.

Splitting them is what lets the lettering stay sharp at any size, read the
theme tokens directly instead of being inverted as a picture, and leaves the
bare mark available on its own for the favicon and social avatars. One custom
property, `--logo-size`, drives the whole lockup: it sets the mark's height and
everything else is expressed in `em`.

The wordmark carries a gradient that opens in the wordmark's own ink, warms
through brand blue across the middle of AHERN, and lands full orange on the I.
The stops sit on measured glyph boundaries rather than round numbers — AHERN
occupies 0–71.3% of the painted box and AI runs 77.9–100%, so the 52% blue stop
falls mid-R. Two details in [public/styles.css](public/styles.css) are load-
bearing and should not be "tidied up":

- The gradient is declared **twice**, plain sRGB first and `in oklab` second.
  Blue and orange blended in sRGB sag through a dead grey-brown at the midpoint,
  which is exactly where a full-width gradient puts its middle; oklab routes
  around it. A browser that can't parse `in oklab` drops that line and keeps the
  sRGB one.
- The whole gradient block sits behind `@supports (background-clip: text)`.
  Without both guards, an unsupported value leaves `background-image: none`
  behind `color: transparent` and the wordmark doesn't render at all.

`--logo-ink` is its own token because the gradient's first stop wants the navy
on light but the full text colour on dark; neither `--color-navy` nor
`--color-text` tracks both.

Colors come from the original logo art — navy `#3A4653→#202932`, blue
`#2CA0FF→#0072E8`, orange `#FF8A2E→#E85400` (dark-theme values; light theme uses
slightly deeper variants of the same three — see the `--color-navy` /
`--color-blue` / `--color-orange` tokens).

### Flat rasters

A gradient wordmark can't be a flat colour anywhere, so the lockup is also
committed as artwork for the places that need a single file — the social card,
print, a decal, an emailed invoice:

- `public/brand/lockup-light.png` — for light grounds.
- `public/brand/lockup-dark.png` — inverted mark plus light-on-dark wordmark.

Both are exported from the live lockup, so they carry the same mark art, the
same Cabinet Grotesk wordmark, and the same gradient (sampled in Oklab to match
what the CSS does). `public/brand/logo.png` is the **superseded** pre-rename
lockup, kept only for reference — it still reads "Ahern AI Solutions" and should
not be used on the site.

The earlier palette remains in the base stylesheet for legacy surfaces.

## Local development

```bash
npm install
node server.js
```

Runs on `http://localhost:3000`. Without `TURSO_DATABASE_URL` set, the
contact form and analytics endpoints work fine but silently don't persist
anything (a warning is logged) — useful for local UI work without a DB.

## Environment variables

Set these in the Render dashboard (Environment tab) for the web service —
**not** in this repo:

| Variable | Required | Purpose |
|---|---|---|
| `TURSO_DATABASE_URL` | Yes, for contact form + analytics | e.g. `libsql://your-db-name.turso.io` |
| `TURSO_AUTH_TOKEN` | Yes, for contact form + analytics | Turso auth token for that DB |
| `SITE_GATE_PASSWORD` | No | **Set = site is private.** Unset = site is public. See [Pre-launch gate](#pre-launch-gate). |
| `SITE_URL` | No | Canonical origin, default `https://ahernai.com`. Only change this if the domain changes. |
| `PORT` | No | Render sets this automatically |

Schema (`contact_submissions`, `pageviews`) is created automatically on
first boot via `CREATE TABLE IF NOT EXISTS` — no manual migration needed
once the two env vars above are set. See [lib/db.js](lib/db.js).

## Pre-launch gate

`ahernai.com` resolves to this service, so the site is reachable by anyone who
types the domain whether or not it's ready. `SITE_GATE_PASSWORD` is the switch
that decides who gets in.

**Set** (any non-empty value) → every request gets a password page instead of
the site ([lib/gate.js](lib/gate.js)), `robots.txt` becomes `Disallow: /`,
`/sitemap.xml` stops existing, and every response carries
`X-Robots-Tag: noindex, nofollow`.

**Unset** → the gate disappears, `robots.txt` opens up and advertises the
sitemap, and the sitemap starts serving.

Going live is therefore deleting one environment variable in the Render
dashboard — not a checklist that can be half-finished, which is the whole
point of routing all of it through one value. Going *back* behind the gate is
setting it again.

Notes:

- **Sharing a preview:** `https://ahernai.com/?gate=<password>` lets someone
  in without a password to relay — the link is the credential. It sets the
  cookie and redirects to the clean URL, so the password doesn't sit in their
  address bar or get passed along in a referrer header.
- **Revoking access:** change the value. The cookie holds an HMAC of the
  password, so changing it invalidates every cookie already handed out.
- **Not a security boundary.** It's a "not yet" sign with a lock on it. There
  are 8 attempts per IP per 10 minutes to make guessing tedious, but don't put
  anything behind it that would actually hurt to leak.
- `/health` stays open so Render can check the service without a password, and
  the stylesheet, the mark, and the favicon stay open because the gate page
  itself renders with them. The gate builds the same split lockup as the rest of
  the site, but writes its CSS out longhand — it renders before any stylesheet
  of ours is guaranteed reachable, so it can't lean on the theme tokens.
- API routes answer `401 {"error": "Not available yet."}` rather than an HTML
  password page, so a fetch from a stale tab fails as JSON instead of blowing
  up in `response.json()`.

To run the gate locally:

```bash
SITE_GATE_PASSWORD=letmein node server.js
```

## Booking

There is no self-serve scheduling. The contact form is the only way in, so
nothing lands on the calendar without a reply first — deliberate for now.
The Cal.com embed that used to sit on the homepage was removed in full
(`git log -- public/index.html` if it's ever wanted back).

**Revisit when** replying to every inquiry by hand becomes the bottleneck,
*and* there's a way to screen before a slot gets taken — the original worry
wasn't booking, it was strangers claiming time unscreened. The PC Builder's
expectation check already sorts leads before they reach you, so one likely
shape is offering a booking link only to people who finish a build, rather
than putting it on the homepage for anyone. Whatever the mechanism, the
principle holds: qualify first, then offer the calendar.

## The service-page build demo

The live estimate terminal now lives on `/services/custom-pcs`, below the build
options. The homepage links to the custom PC service page. The demo
still reads the shared `public/pricing.js` model and hands the selected track
to the full builder. Its markup is in `content/services/builderDemo.html`.

The page loads the pricing model before `public/script.js`. Its
`data-default-track="gaming"` selects the initial estimate; buttons still link
to the builder if the pricing model is unavailable. Estimates remain labeled
as typical builds, and the output is a polite live region.

## PC Builder sandbox

### Final-step startup preview

The final expectation question now powers on the 3D preview. A case/appliance
indicator fades on first; visible fan rotors accelerate and settle, and selected
ARGB fades in. Other cases retain ordinary unlit fans. Sealed appliances show
their status indicator without invented external fans or rainbow lighting.

`public/pc-builder.js` emits a presentation `phase` (`configuring`, `expectation`,
or `summary`) with each `ahern:build-change`. The scene starts only when the
estimate is complete and the visitor is reviewing the estimate or summary.
Answering that question does not replay startup. Editing an earlier answer
returns the preview to idle; returning to review powers it on again. Saved
complete builds also start up after the hardware finishes assembling.

Timing and lighting behavior are in `public/builder-power.mjs`, separately from
prices and answers. Startup takes about 2.8 seconds after assembly, advances
only while the preview is visible, and never delays the question or quote CTA.
The motion toggle and reduced-motion preference show a static powered state
immediately. No audio is used. The camera gently settles into the assembled view
on startup; rotation and other view controls remain available.

`/pc-builder` is a data-driven quiz that assembles a possible build live as
the visitor answers plain-language questions. All of it lives in
[public/pc-builder.js](public/pc-builder.js) — the questions are plain data
(`PURPOSE_STEP` + `TRACKS`), and each option's `effect(build)` writes the
parts it implies. To add or reword a question, edit the data; the rendering
and navigation don't change.

The answered path is the single source of truth and it lives in the URL
hash — `#b=<track>.<index>.<index>…`, e.g.
`/pc-builder#b=ai.1.2.1.2.1.2`. That one decision buys a lot:

- **Browser back/forward** steps through questions instead of leaving the page.
- **Refresh** keeps the visitor's place.
- **A finished build is a link.** "Copy link" on the summary reopens the exact
  configuration, and the link is embedded in the message the "Get this build
  quoted" CTA pre-fills — so a quote request arrives with a one-click way to
  see the build behind it.

A malformed hash truncates at the first bad token rather than throwing, so
a mangled link still lands on a usable step.

Other entry points:

- `?track=gaming|creative|ai|everyday` skips the first question (used by the
  "Start this build" links on the custom PC service page) and is rewritten to a `#b=` hash
  on load.
- The CTA hands off to the homepage contact form via `?interest=&build=`,
  read by `prefillFromBuilder()` in [public/script.js](public/script.js).

Keyboard: number keys answer, arrows move between options, `Backspace` goes
back. Answering moves focus to the new question, and a visually-hidden live
region announces only the parts that changed.

### Pricing

**All prices and fees live in [public/pricing.js](public/pricing.js), verified
September 2026 against US street pricing** — Amazon/Newegg lowest current
listings, not MSRP. MSRP is meaningless in this market: the RTX 5090 carries a
$1,999 sticker and sells around $4,500.

**Re-check this file quarterly.** Components are moving 10–15% a quarter and
the catalog went badly stale once already — it sat on RTX 40-series parts and
pre-shortage memory prices while a 64GB DDR5 kit went from ~$190 to ~$900,
which meant the builder was quoting some machines below what their parts cost.
Update `AS_OF` whenever you touch the numbers, so a stale estimate is visibly
stale on the summary.

The catalog holds four things:

| Key | What it is |
|---|---|
| `parts` | The catalog. Each entry has the label the site shows, a `[low, high]` price band, a `tier`, and any labor modifiers it triggers. |
| `platform` | Motherboard, PSU, fans, OS, cabling — nobody picks these in the quiz but they cost real money, sized to the build's highest-tier part. |
| `labor` | Flat build fee per track. Local AI scales with GPU tier, because that work is systems integration, not assembly. |
| `laborModifiers` | Custom loop, showpiece build, rack mounting. |

Hardware is quoted at cost **plus 10% handling** (`PARTS_HANDLING`), shown
as its own line on the summary rather than folded into the parts figure — a
disclosed percentage is defensible, the same money hidden inside a component
total is what people feel cheated by later. It isn't margin for its own sake:
prices move between quoting and buying, and without it every one of those
moves comes out of the build fee. Quoting at bare cost in this market isn't
generous, it's uninsured.

**Handling applies to the platform too, not just the parts picked in the
quiz.** It didn't until September 2026, and that was a straight bug: the
platform is $330–$4,000 of board, PSU, OS and cabling bought at cost in the
same market, on the same curve, and exempting it meant the build fee quietly
absorbed every price move on that share of the hardware — $25–$100 a build,
more on a workstation. An appliance has no platform line, so appliance totals
were never affected and did not change.

Because of that, the summary prints the platform **above** the handling line.
Someone checking 10% against the line above it has to land on the number
shown; a disclosed fee that doesn't reconcile is worse than one that was
never broken out. If you reorder those rows, the arithmetic stops being
checkable from the page.

Changing `PARTS_HANDLING` updates the estimate, the summary breakdown, the
copied spec text and the pre-filled quote message automatically — they all
read it through `PRICING.handlingPct`. **The two prose mentions in
[public/pc-builder.html](public/pc-builder.html) are hand-written and won't
follow**; change those by hand or the page will contradict the estimate.

`VALID_DAYS` (7) drives the "good for 7 days" line. It caps the exposure on a
quote someone sits on for a month, and said out loud it reads as competence
rather than hedging.

The build fee still carries the free consult, testing, warranty and RMA
handling, and the occasional DOA rebuild. Fees were left unchanged in the
September 2026 repricing — the work didn't get harder, and the handling
percentage is what addresses the margin problem.

### AI appliances, and the one forking track

The AI track asks **how do you want it delivered** before anything else, and
the answer changes every question after it. A workstation gets the original
five (model size, daily use, storage, location, cooling); an appliance gets
three (model size, priority, storage), because a sealed box has no cooling or
case to choose.

That fork is why `TRACKS[x].steps` may be **either an array or a function of
the build so far**, resolved through `stepsFor()`. Both `recompute()` and
`decodeAnswers()` replay answers through it rather than reading a fixed list,
so an index in the URL hash is always validated against the questions that
were actually on screen at that point. `slotsFor()` does the same job for the
spec panel — an appliance fills two slots (`appliance`, `storage`) instead of
six.

Appliances live in `appliances`, not `parts`, and `estimate()` routes them
through `estimateAppliance()`. They replace the CPU, GPU, memory **and**
platform in one SKU, so they skip the platform table entirely — putting one in
the GPU slot would have double-counted the rest of the machine. `est.platform`
is therefore `null` on an appliance and every consumer has to tolerate that.

They earn their place on the maths: a 70B model needs ~40–70GB to load, which
is two RTX 5090s and about $9,000 of GPU in a workstation, or 128GB of unified
memory in a $2,300 Strix Halo box. The appliance is much slower per token —
bandwidth is what it trades away, not capacity — so the second question is
explicitly about that trade, and picking "fastest answers" swaps the NVIDIA and
AMD boxes for the higher-bandwidth Mac Studio equivalents with a note that it
isn't CUDA.

Labor for an appliance is `labor.appliance` ($650), lower than a build fee
because there is no assembly — but the work that actually matters on a local
AI system is unchanged: quantization, the inference server, integration, and
proving it holds up under load.

> **Adding the fork shifted every AI answer index by one.** A pre-existing
> `#b=ai.…` link now decodes to different answers. Nothing was live behind the
> gate when this changed, so no real share links broke — but if you ever
> insert a step ahead of others again, that is the cost.

Part keys are named for the **job the part does** (`game4k`, `aiFlagship`,
`creatorVideo`), never for the silicon in it. The original catalog used model
names (`rtx4070ti`, `ai4090`), which meant every key had to be renamed and
every reference in `pc-builder.js` chased down the moment the 40-series aged
out. Labels carry the model number; keys don't.

There's deliberately **no budget question**. Asking for a budget up front
makes people guess a number before they know what they want, anchors them
low, and hides the options that would have taught them what things cost.
The estimate updates as they answer instead, so changing an answer visibly
moves the number.

Each track closes with a non-binding expectation check (`EXPECT` /
`expectationStep()` in [public/pc-builder.js](public/pc-builder.js)) that
reads the finished estimate back in the question itself — *"This build comes
to $3,650–$5,550. Does that land where you expected?"* It gates nothing and
changes no part. Its `close` text is shown back to the visitor on the
summary; its `lead` text rides along in the quote request, so a lead arrives
already labelled *ready to talk specifics* / *wants to find savings* /
*has room to go bigger*.

Estimates are **ranges, not point values** — a single number reads as a
quote. Totals round to the nearest $25 because the inputs aren't precise
enough to justify a figure that looks like it is. `AS_OF` is shown on the
summary so a stale estimate is visibly stale; update it when you refresh
prices.

The estimate the visitor was shown — plus the price date and a link back to
the exact config — is embedded in the message the quote CTA pre-fills, so a
request that arrives weeks later still shows what they were quoted.

When this moves to live vendor pricing, `parts` is the seam: each entry
grows a product id and `price` gets refreshed on a schedule. Nothing else
needs to change.

## Early website offer (superseded)

The original three-pillar homepage listed websites beneath the service cards.
The September 12 website packages replaced the early positioning and prices
described below. Current offers are published on the
[websites and custom tools page](https://ahernai.com/services/websites).

Two things in that section are load-bearing and shouldn't be "corrected":

- **Website-only is priced *above* the bundle** — $9,500 minimum standalone
  against $6,500–9,500 for the same site with the intake automation wired in.
  That inversion is the whole mechanism. A site with no system behind it is
  work with no follow-on, so it's priced as a deterrent, and the copy says why
  in plain words rather than hiding it. Anyone who pays it has made it worth
  the week.
- **The rows are a list, not a card grid.** Four price cards in a row invite
  comparison, and in that format a standalone tier costing more than the bundle
  above it reads as a bug. As rows carrying their own reasoning, it reads as
  the deliberate filter it is.

The published floor ("Engagements start at $6,500") is the other half of the
filter. It belongs on the page, not behind a "contact for pricing" — the number
is what turns away the quick-brochure-site enquiries before they arrive, and
hiding it means having exactly the conversation it exists to avoid.

`.web-proof` is the portfolio for this pillar, and it's this site: Express,
first-party analytics, no CMS, the URL-encoded configurator, the token-driven
themes. The work was already done; it just wasn't labelled.

Pricing here is **not** in [public/pricing.js](public/pricing.js) — that file is
the PC Builder's cost model and nothing else. These figures are copy, and live
in the markup.

### Public navigation

The public header provides navigation, sign-in, theme switching, and a general
consultation link. The homepage service cards link to all six offerings.
Visitors can reach the PC Builder from the custom PC service page.

## Blog / reference builds

Posts live as Markdown files in [content/posts/](content/posts/) with
front matter:

```md
---
title: Post title
date: 2026-05-12
tag: Reference build — AI automation
excerpt: One-sentence summary shown on the blog index.
---

Body in Markdown...
```

Add a `.md` file, commit, push — it shows up at `/blog` and
`/blog/<filename-without-.md>` automatically. No build step, no CMS.

**These are reference builds, not case studies, and the difference is not
cosmetic.** They were originally written as case studies — first person
plural, a named client type, results attached — before there was a first
customer. Published, that is a claim about work that did not happen. They
now describe how a problem gets solved, priced from real components, and
each one closes by saying what it is.

Keep it that way. A post may become a genuine case study **only** when there
is a real engagement behind it and the client has agreed to be named. Until
then the tag stays `Reference build`, results stay design targets rather
than achievements, and the voice stays first person **singular** — the rest
of the site says "I", and "we" implies a team that does not exist.

Post dates are date-only strings. `server.js` formats them with
`timeZone: 'UTC'` (`POST_DATE_FORMAT`); without it `new Date('2026-06-30')`
is UTC midnight, renders as the 29th in any US timezone, and disagrees with
both the `<time datetime>` attribute and the sitemap's `lastmod`.

## About and Privacy

[lib/pages.js](lib/pages.js) holds the markup for `/about` and `/privacy`,
rendered through `renderPage()` like the blog rather than living as static
files in `public/` — they need the same chrome, canonical and OG tags, and
a third and fourth hand-written copy of the header and footer is how those
copies start disagreeing.

**The privacy page is specific, not boilerplate, and that makes it a
maintenance obligation.** It names the exact columns [lib/db.js](lib/db.js)
writes, states that no cookies are set, that no IP address is stored, and
that Fontshare is the only third party the browser contacts. Every one of
those is checkable against the code, which is the point — a generic policy
mentioning advertising partners this site does not have would be worse than
none, because the honest version is a selling point.

If you add a tracker, an embed, a chat widget, or a column to either table,
that page is now false. Update it in the same commit.

## Structured data

One `ProfessionalService` node, inline in [public/index.html](public/index.html),
plus `BlogPosting` on each post from `seo.blogPostingSchema()`. The business
node lives on the home page rather than in `renderPage()` on purpose:
crawlers expect a single such node at the root, and emitting a copy on every
rendered page is how two copies drift apart.

Everything asserted in it appears in visible copy somewhere on the site. Do
not add `aggregateRating`, `review`, `openingHours`, `geo` or `priceRange`
without a real source — invented structured data is a manual-action risk,
and a fabricated review rating is the fastest way to lose the rich result
entirely.

Server-rendered JSON-LD goes through `jsonLdText()` in
[lib/layout.js](lib/layout.js), which escapes `<`, `>` and `&` to their JSON
unicode forms. Without it a post title containing `</script` would close the
element early and break the page open — the HTML parser does not care that
the sequence is inside a JSON string.

## Analytics

Every page load beacons `path` + `referrer` to `/api/track`, which writes a
row to the `pageviews` table in Turso — first-party, no cookies, no
third-party script. Owners can view totals and popular pages at `/portal/visits`
behind the portal login. Direct SQL remains available through Turso, e.g.:

```sql
SELECT path, COUNT(*) AS views FROM pageviews GROUP BY path ORDER BY views DESC;
```

## Search & link previews

Both `robots.txt` and `/sitemap.xml` are generated
([lib/seo.js](lib/seo.js)) rather than committed as static files — they change
shape with the pre-launch gate, and the sitemap reads `content/posts/` so
adding a post adds a sitemap entry with no separate step.

Static pages deliberately carry **no `lastmod`**. A date that moves on every
deploy teaches crawlers the field is noise, which costs more than the freshness
signal is worth. Blog posts get a real `lastmod` from their front-matter date.

Every page sets a canonical URL. That matters most on `/pc-builder`, where
every shared build is the same page with a different `#b=…` hash and tracks
arrive via `?track=`; without a canonical each variant looks like a separate
thin page.

`www.ahernai.com` 301s to the apex, so the apex is the canonical host. It's
configured in one place — `SITE_URL` in [lib/seo.js](lib/seo.js) — and
canonicals, `og:url`, and sitemap entries all build from it.

### The link preview card

`public/brand/og-image.png` is the 1200×630 image that shows up when the site
is pasted into a text, Slack, or Facebook. It's generated by
[scripts/make-og-image.js](scripts/make-og-image.js) and committed:

```bash
node scripts/make-og-image.js
```

It exists because the lockup can't be used directly. The lockup rasters are
transparent PNGs; link scrapers flatten transparency onto a background of their
own choosing — usually white — so the mark can come out nearly invisible in
exactly the moment it's supposed to make an impression. The script bakes the
dark brand background in so the card looks the same everywhere.

It builds from **`lockup-dark.png`**, not the light one. The card ground is
`#0a0d0c` and the script composites without recolouring, so a light-ground
lockup would put near-black line-work on a near-black card.

There's no image library involved on purpose: a native dependency shipped in
every deploy forever, to produce one static file that changes when the lockup
does, is a bad trade. PNG is deflate plus per-scanline filters, and Node's
`zlib` already covers both directions. **Re-run it whenever the lockup changes.**

## Deployment

Render Web Service, auto-deploy on push to `main`:
- Build command: `npm ci --include=dev && npm run build`
- Pre-deploy command: `npm run portal:db`
- Start command: `node server.js`

Live at [ahernai.com](https://ahernai.com) (apex `A` → `216.24.57.1`,
`www` `CNAME` → `ahern-ai-solutions-web.onrender.com`, DNS at GoDaddy, TLS
issued by Render).

### Crew Room remote deployment (September 14, 2026)

Owner-only remote access is enabled at `https://crew.ahernai.com/`. Mike completed
Cloudflare sign-in and Zero Trust Free activation, explicitly approved owner-only
access, then completed the Access login. The dedicated connector runs as
`sprawl-crew-tunnel.service` on Neb; its token is private and absent from this repo.
The origin remains loopback-only at `127.0.0.1:9132`. No router port forwarding or
changes to Hosaka's connector, mail routing, or established agent services were made.
Operational details and recovery steps live in the private Hermes workspace's
`crew-room/REMOTE-ACCESS.md`. Native Android apps remain future work.
## Ono-Sendai owner mailbox

The Ono-Sendai sidebar opens a three-pane mail client for an owner who has paired a mailbox device at `/portal/ono-sendai/setup`. The owner can search and read a folder, create a folder, move messages, change read status, compose, reply, reply all, and forward an original message with its attachments. The reader offers Star and Unstar for the selected message. These actions change the provider’s IMAP flagged state and preserve read status. The Overview shows recent starred inbox messages after its next sync. Select a linked message to open it in the matching mailbox, including messages beyond the first inbox page. Links carry the provider’s inbox UID and UIDVALIDITY so an expired link cannot open a different message. Paired devices publish inbox summaries from the same provider used by the reader.

On November 30, 2026, a live check confirmed that a reply and a forward in the same inbox appeared as separate entries on Overview. Removing either star left the other entry visible. Each remaining link opened the exact message in its owning inbox, and both entries disappeared after both stars were removed.

The production portal build, 93 portal tests, 94 Satori tests, eight Chicago timezone cases, 38 mail-worker tests, and the Docker Compose smoke test passed.

Install the matching worker from the Ono-Sendai repository on the paired VM. Enter its printed device fingerprint in **Enable the mail client** on the owner setup page. The existing feed credentials continue to serve Overview. Rotating the feed requires pairing the device again. Before device pairing the mailbox route displays the existing summary.

Mailbox actions require the owner session and CSRF token. The VM connects outbound with two credentials. Actions and results stay in memory in the current single-instance portal and expire on disconnect or timeout. The Gmail credential and submission deduplication database stay on the VM. Reading renders text and attachment names. Files in a forwarded original are included as an attached email.

### Choosing a mail account

Ono-Sendai opens to the owner's connected mailboxes. Select an address to open its inbox or use **All accounts** to switch. The Overview shows unread counts per account and the four newest starred messages across accounts, labeled with their source address. A missing count appears as unavailable. Each command is bound to the selected account. Owners can choose **Add Account** to connect Gmail, Google Workspace or Yahoo from the paired portal. Setup checks incoming and outgoing access using a provider app password encrypted for the paired device. After the first summary, the mailbox appears on the account list and Overview. Other IMAP providers still use the VM configuration and explicit sharing workflow.

Validation covers account isolation, unknown account IDs, missing counts, combined starred mail, per-account widget links, and the account ID on browser mail actions.
