TASKNOVA — SUPABASE CONNECTION & AUTHENTICATION SETUP
======================================================

CURRENT PACKAGE STATUS
----------------------
- The Project URL and browser publishable key have been added to
  supabase-config.js.
- The database schema was reported as successfully run in the TASKNOVA
  Supabase project.
- Account, login, dashboard and lesson-progress sync code is included.
- A live end-to-end sign-up test has NOT yet been completed from the hosted
  website. This package has not been published to a public URL by this step.

IMPORTANT SECURITY NOTES
------------------------
- The sb_publishable_ key is designed to be included in browser code. It does
  not replace user authentication or Row Level Security.
- Never put a Supabase secret key (sb_secret_...), legacy service_role key,
  database password, email password or recovery code in this project.
- Keep Row Level Security enabled. The supplied schema creates owner-only
  policies for profiles and course_progress.
- Ask a parent/guardian to supervise hosting, database and business accounts,
  and to review account eligibility, privacy and terms before inviting users.

WHAT THE WEBSITE DOES
---------------------
- Supabase Auth handles email/password registration and sign-in.
- A database trigger creates a profile when a new Auth user is created.
- Learners can save completed lesson markers in course_progress.
- Dashboard reads only the signed-in learner's own profile and progress.
- Local course-progress markers are merged into the signed-in learner's cloud
  records when they open CERTIFY while signed in.

WHAT IT DOES NOT DO YET
-----------------------
- No marketplace orders, seller messaging or marketplace payments.
- No $20 certificate checkout or real certificate issuance.
- Browser-scored quiz results are not trusted proof of assessment completion.
- Lesson markers are progress tracking only, not verified credentials.
- Public certificate verification is still a preview.

NEXT CONFIGURATION STEPS
------------------------
1. A parent/guardian should open the TASKNOVA project in Supabase.
2. Confirm the SQL Editor schema was run successfully. Do not run the schema
   repeatedly unless you understand the SQL and have checked the existing
   objects. The schema file is included at supabase/schema.sql for reference.
3. In Authentication settings, confirm the Email sign-in provider is enabled.
4. Before testing email confirmations, publish the static website to an HTTPS
   host such as Netlify. The account code sends confirmation links to
   /dashboard.html on the website's current origin.
5. After the hosting provider gives the site its URL, open Supabase >
   Authentication > URL Configuration:
     - Set Site URL to the exact public TASKNOVA homepage URL.
     - Add the exact dashboard redirect URL, ending in /dashboard.html, to
       the allowed Redirect URLs list.
     - If using Netlify preview deploys, add only an appropriately scoped
       preview pattern when it is actually needed. Prefer the exact production
       URL for the live site.
6. Open the hosted TASKNOVA site and visit account.html.
7. With adult supervision, create a test account using an email address you
   are allowed to use. Use a unique password and do not share it in chat.
8. If email confirmation is enabled, open the confirmation email and follow
   its link. Then sign in through account.html.
9. Open certify.html, mark a lesson complete, then open dashboard.html.
10. Confirm the saved lesson appears in the dashboard. Sign out and sign back
    in to confirm the progress remains available.

TESTING & SAFETY
----------------
- Use a test account first. Do not collect other people's information during
  testing.
- Test that signed-out visitors cannot read learner records.
- Test that one learner cannot read or change another learner's records.
- Review the SQL policies with someone experienced in Supabase security
  before public release.
- Configure a production email sender before broad sign-ups; default email
  delivery limits may be unsuitable for a public launch.

OFFICIAL DOCUMENTATION
----------------------
API keys:
https://supabase.com/docs/guides/getting-started/api-keys
Auth redirect URLs:
https://supabase.com/docs/guides/auth/redirect-urls
Row Level Security:
https://supabase.com/docs/guides/database/postgres/row-level-security
