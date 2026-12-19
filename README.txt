TASKNOVA — LAUNCH PREVIEW PACKAGE
=================================

WHAT THIS IS
------------
A responsive, static website preview for TASKNOVA. It includes a landing page,
service search, category filters, mobile navigation, and explanatory preview
modals. It is built with plain HTML, CSS and JavaScript. No Python or code
installation is needed to view it.

IMPORTANT: THIS IS NOT YET A LIVE MARKETPLACE
---------------------------------------------
The marketplace is still a preview: there are no live seller profiles, chat,
bookings, order management, marketplace payments, mailing-list registration or
working referral system. The service cards are illustrative examples, not real
seller offers. Account screens and a Supabase integration scaffold are included
for learner accounts and lesson-progress sync, but they do not work until a
Supabase project is configured using SUPABASE-SETUP.md and the SQL schema.

HOW TO VIEW ON WINDOWS
----------------------
1. Extract the TASKNOVA-launch.zip file.
2. Open the tasknova-launch folder.
3. Double-click index.html.
4. It should open in your web browser.

HOW TO PUBLISH THE PREVIEW ONLINE
---------------------------------
A parent/guardian should create and manage the hosting account and review the
site before public release. Do not share passwords or payment details in chat.

1. Open https://app.netlify.com/drop in a browser.
2. Sign in to the hosting account managed by your parent/guardian.
3. Drag the extracted tasknova-launch folder onto the upload area.
4. Netlify will publish the static preview and show a URL ending in netlify.app.
5. Open that URL and test it on both desktop and mobile.

The online site will still be a preview, not a functioning marketplace. Netlify
hosting instructions can change; see the official guide:
https://docs.netlify.com/start/quickstarts/netlify-drop-quickstart/

BEFORE A REAL PUBLIC BUSINESS LAUNCH
------------------------------------
- Choose and verify a business name and domain availability.
- Connect a secure backend for accounts, profiles, listings, messages and orders.
- Never store passwords in browser localStorage or in plain text.
- Add age requirements, moderation, reporting and dispute handling.
- Have a qualified adult review legal, privacy, tax and consumer obligations
  for the countries where the service will operate.
- Select payment providers only after checking country coverage, legal eligibility
  and account-holder requirements. Use test mode before taking real payments.
- Publish accurate contact details, privacy notice, terms, refund policy and
  service rules. The draft policy files in this package are not legal advice and
  must be reviewed and completed before use.
- Test accessibility, security, mobile layouts, backups and support workflows.

ADVERTISING
-----------
A starter advertising pack is in AD-COPY.md. The ad copy promotes an upcoming
preview and does not claim that the marketplace is already accepting orders.
Do not pay to advertise until the destination page, contact path, privacy notice
and service availability have been checked. Any paid advertising account and
spend should be managed by a parent/guardian.

TASKNOVA CERTIFY
----------------
Open certify.html to use the free starter courses. The preview contains six
introductory learning paths, three lessons per path, five-question assessments,
a pass mark of 80%, local progress tracking and the proposed USD $20 certificate
price shown only after a learner passes. Open verify.html to see the certificate
verification preview.

The current package includes the provided Supabase Project URL and browser
publishable key in supabase-config.js. After the site is hosted over HTTPS and
Supabase Auth redirect URLs are configured, sign-in, learner profiles and
lesson-completion sync can be tested against the protected database. Until a
learner signs in, course progress stays in this browser's localStorage.
The assessment is still browser-scored; neither local nor synced lesson markers
are trusted proof of assessment completion. No payments are processed, no real
certificates are issued and public verification is not active. Do not take
payments or advertise certificates as available until server-side assessment
validation, payment confirmation, credential issuance and public verification
have been implemented and reviewed. See CERTIFY-IMPLEMENTATION.md.


ACCOUNT & CLOUD PROGRESS SETUP
------------------------------
See SUPABASE-SETUP.md. It explains how an adult-managed Supabase project is
connected. The browser file supabase-config.js is preconfigured with the project URL and
publishable key. Never place a service_role or secret key in frontend code.
The SQL schema is in supabase/schema.sql and enables Row Level Security. See
SUPABASE-SETUP.md for the remaining Auth redirect and live testing steps.
