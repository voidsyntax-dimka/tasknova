TASKNOVA CERTIFY — PRODUCT & IMPLEMENTATION NOTES
=================================================

PRODUCT MODEL
-------------
- Course access: free.
- Certificate issuance price: USD $20 per course certificate (proposed price).
- Eligibility: finish every required lesson and achieve at least 80% on the final assessment.
- Payment is separate from learning. Payment alone never creates eligibility.
- Credential type: TASKNOVA Certificate of Completion. It is not represented as an accredited qualification, degree, licence or government credential.

COURSE PATHS IN THIS PREVIEW
----------------------------
1. Python Programming Foundations
2. Web Development Basics
3. Graphic Design Foundations
4. Digital Marketing Foundations
5. Artificial Intelligence Foundations
6. Data Analysis Foundations

Each starter path contains three short lessons and a five-question assessment. Learners need four correct answers (80%) to pass. Course content is introductory and should be reviewed and expanded by qualified subject-matter reviewers before a paid public launch.

WHAT WORKS IN THE STATIC PREVIEW
--------------------------------
- Course catalogue and search.
- Course lesson navigation.
- Marking lessons complete.
- Course progress display.
- Final assessment with automatic scoring.
- 80% pass threshold.
- Local browser progress saving via localStorage.
- Certificate eligibility panel after passing.
- $20 USD fee displayed after the assessment is passed.
- A certificate-verification preview page.

WHAT IS NOT CONNECTED
---------------------
- Account pages and a Supabase Auth integration scaffold are included, but no account is available until a project is configured.
- Optional cloud syncing of lesson-completion markers is included after setup; assessment pass status is not synced or trusted.
- No secure payment checkout.
- No real certificate issuance or downloadable credential.
- No public credential database or working verification lookup.
- No identity, proctoring or anti-cheating controls.
- No accreditation or external recognition.

The localStorage progress is only a convenience for this browser preview. It can be changed or cleared by the user and must never be treated as trusted evidence of course completion or payment.

REQUIRED BEFORE TAKING PAYMENTS OR ISSUING CERTIFICATES
-------------------------------------------------------
1. Publish complete syllabi, learning outcomes, prerequisites, estimated study time and lesson resources for every course.
2. Have course content and assessments reviewed by knowledgeable instructors or subject-matter reviewers.
3. Move learner progress and assessment scoring to a secure backend. Validate eligibility on the server; do not trust browser state.
4. Connect a payment provider that is legally available to the business and the learner's country. Use server-side payment confirmation/webhooks. Never store card data.
5. Charge only after the learner passes. Show the USD $20 price, any applicable taxes, currency conversion, payment fees and refund terms before payment.
6. Issue a credential only after the server confirms both assessment eligibility and successful payment.
7. Give every issued certificate a cryptographically random, unique ID. Store the course, learner display name, issue date, credential status and assessment rule version securely.
8. Build a public verification endpoint that reveals only the minimum information needed to validate a credential. Support revocation/correction where appropriate.
9. Publish a clear privacy notice, terms, refund policy, certificate policy, support contact and age requirements. Have a qualified adult review legal, tax, consumer protection and privacy obligations in each launch country.
10. Do not imply that TASKNOVA certificates are accredited unless formal authorisation/recognition is actually obtained and can be substantiated.

SUGGESTED PRODUCTION DATA MODEL
-------------------------------
- courses: id, slug, title, description, syllabus_version, status
- lessons: id, course_id, title, content, sort_order
- assessments: id, course_id, version, pass_percent
- questions: id, assessment_id, prompt, options, answer_key (server-only)
- enrollments: id, user_id, course_id, created_at
- lesson_progress: id, enrollment_id, lesson_id, completed_at
- assessment_attempts: id, enrollment_id, assessment_version, score, passed, submitted_at
- certificate_orders: id, user_id, course_id, amount, currency, payment_status, provider_reference
- certificates: id, public_certificate_id, user_id, course_id, issued_at, status, syllabus_version

SECURITY NOTES
--------------
- Keep assessment answer keys and payment secrets on the server, never in public JavaScript.
- Do not use localStorage as proof of identity, payment or completion.
- Use authenticated, role-protected database rules and rate-limit assessment/verification endpoints.
- Do not store full card details. Depend on the payment provider's hosted or tokenised checkout.
- Minimise learner data and avoid exposing email addresses or other private information on public verification pages.


ACCOUNT IMPLEMENTATION UPDATE
-----------------------------
The project now includes account.html/account.js, dashboard.html/dashboard.js,
supabase-client.js, supabase-config.js, SUPABASE-SETUP.md and supabase/schema.sql.
These provide Supabase Auth sign-up/sign-in and cloud sync for lesson-completion
markers after configuration. The learner can only read or change rows allowed
by their authenticated user ID. Assessment scores and certificate eligibility
remain local-only and untrusted until a server-side assessment service is built.
