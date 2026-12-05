import type { ArchitectureFlow, ProjectSlug } from './types';
import { flowLayouts } from './flow-layouts';

/**
 * Texts of the animated architecture diagrams, in English, step for step with flows.fr.ts. Roles and flows only:
 * no code, no business rules, no customer names, no security settings.
 */
export const flowsEn: Record<ProjectSlug, ArchitectureFlow> = {
  senbimo: {
    layout: flowLayouts.senbimo,
    text: {
      summary:
        "SenBimo's architecture: three audiences, pages and a back office, an API that alone talks to the database, and four services around it.",
      frame: 'SenBimo · Next.js on Vercel, Paris',
      nodes: {
        courte: {
          title: 'Short stays',
          subtitle: 'Travellers, hosts',
          role: 'Travellers book a stay; hosts publish their listings and confirm requests.',
          tested: 'E2E journeys for travellers and hosts, with and without JavaScript.',
        },
        longue: {
          title: 'Long-term lets',
          subtitle: 'Property management',
          role: 'Owners entrust a property; tenants apply, then sign their lease online.',
          tested: 'One E2E journey plays the whole funnel with its four actors, each in their own browser.',
        },
        equipe: {
          title: 'Team',
          subtitle: 'Operations',
          role: 'The SenBimo team runs the platform from the back office and receives the alerts.',
          tested: "Two-factor authentication, exercised by the team's E2E journeys.",
        },
        pages: {
          title: 'Pages and spaces',
          subtitle: 'Booking, mandate, lease',
          role: 'What users see: search, booking, password-free spaces, messaging that hides contact details.',
          tested: '20 Playwright E2E journeys, on a 360 px phone and with the keyboard.',
        },
        backoffice: {
          title: 'Back office',
          subtitle: 'Settings, cockpit',
          role: 'Settings and switches that change without a redeploy, plus a tracking cockpit.',
          tested: 'Two dedicated E2E journeys: the cockpit and the team console.',
        },
        api: {
          title: 'API',
          subtitle: 'Only door to the database',
          role: 'The only component allowed to talk to the database. Every request is checked there before going further.',
          tested: '217 Vitest files, including 52 integration tests on a real database.',
        },
        base: {
          title: 'Postgres database · Supabase',
          subtitle: 'Statuses and append-only logs',
          role: 'Status changes go through engines inside the database. Logs are append-only: you add, you never rewrite.',
          tested: '42 pgTAP files: schema, transitions, immutability, access rights.',
        },
        ytosign: {
          title: 'Ytosign',
          subtitle: 'Signature',
          role: 'The e-signature service, also built by Bassirou.',
          tested: 'In tests, a Ytosign stand-in plays the signature.',
        },
        email: {
          title: 'Email',
          subtitle: 'Send queue',
          role: 'Emails leave from a send queue, picked up regularly, with a fallback inside the database.',
          tested: 'Scheduled jobs tested with pgTAP.',
        },
        calendriers: {
          title: 'Calendars',
          subtitle: 'iCal, 30 min',
          role: 'The calendars the host keeps on other sites, re-read every 30 minutes.',
          tested: 'iCal parsing tested with Vitest, the calendar horizon with pgTAP.',
        },
        surveillance: {
          title: 'Monitoring',
          subtitle: 'Every hour',
          role: 'The hourly health check, and its fallback if the check itself goes quiet.',
          tested: 'The health route has Vitest tests; platform health has pgTAP tests.',
        },
      },
      scenarios: [
        {
          title: 'Book a stay',
          states: ['Sent', 'Awaiting host', 'Confirmed', 'Code sent'],
          steps: [
            {
              token: 'Request',
              text: 'The traveller picks dates and sends a booking request.',
              detail: 'The form also works without JavaScript.',
            },
            {
              text: 'The page passes the request on. No password to create: the customer space will open with a code.',
              detail: 'Next.js 16 on Vercel, Paris region.',
            },
            {
              text: 'The API checks the request. It alone may write to the database.',
              detail: 'Rate limiting and a captcha against abuse.',
            },
            {
              text: 'An engine inside the database records the request, and the event enters a log that is never rewritten.',
              detail: 'SQL engines; append-only events log.',
            },
            {
              text: 'The host confirms from their space: the engine moves the booking to “confirmed”.',
              detail: 'A status always changes through the engine, never by a direct write.',
            },
            {
              token: 'Code',
              text: 'An email leaves through the send queue: the traveller gets a code to find their booking again.',
              detail: 'A scheduled job empties the queue, with a fallback inside the database.',
            },
          ],
        },
        {
          title: 'Sign a lease',
          states: ['Ready', 'Sent', 'Signed', 'Lease signed'],
          steps: [
            {
              token: 'Lease',
              text: 'The mandate is signed and the tenant chosen: the team prepares the lease.',
              detail: 'The whole funnel is played in E2E by its four actors.',
            },
            {
              text: 'From the back office, the team sends the lease for signature.',
              detail: 'The back office has its own E2E journeys.',
            },
            { text: 'The API prepares the hand-off to Ytosign.', detail: 'A call to the Ytosign API.' },
            {
              text: 'The lease goes to Ytosign, which invites each signer.',
              detail: 'Ytosign, the other product shown on this site.',
            },
            { text: 'Each party signs online, on Ytosign.', detail: 'In tests, a Ytosign stand-in plays this step.' },
            {
              token: 'Notice',
              text: 'Ytosign notifies SenBimo. The API checks the notice really comes from Ytosign, files it, then processes it.',
              detail: 'Signed notice; if one is lost, an hourly catch-up picks it up.',
            },
            {
              token: 'Lease',
              text: 'The lease moves on its own to “Lease signed”, and the change is logged.',
              detail: 'Transition made by the database engine.',
            },
          ],
        },
        {
          title: 'Sync a calendar',
          states: ['To re-read', 'Up to date'],
          steps: [
            {
              token: 'Dates',
              text: 'Every 30 minutes, a scheduled job re-reads the calendars the host keeps on other sites.',
              detail: 'A scheduled job on Vercel.',
            },
            { text: 'The job must prove who it is before writing anything.', detail: 'Authenticated job route.' },
            { text: 'Availability is updated in the database.', detail: 'Written through the API, as always.' },
            { text: 'Travellers see up-to-date availability on the listing.', detail: 'iCal parsing tested with Vitest.' },
          ],
        },
        {
          title: 'Watch the platform',
          states: ['Started', 'Logged', 'Alert', 'Restarted'],
          steps: [
            {
              token: 'Check',
              text: 'Every hour, a scheduled job starts the health check.',
              detail: 'A scheduled job on Vercel.',
            },
            {
              text: 'The API checks the whole chain: configuration, database access, settings.',
              detail: 'The health route has its tests.',
            },
            { text: 'Every run is written to the database log.', detail: 'Append-only events log.' },
            {
              token: 'Alert',
              text: 'If a link does not answer, the check fails and the team is alerted.',
              detail: 'Variant: what happens during an outage.',
            },
            {
              token: 'Restart',
              text: 'And if the scheduled job itself goes quiet, the database notices and restarts the check.',
              detail: "Fallback through pg_cron, which watches for the hourly check's silence.",
            },
          ],
        },
      ],
    },
  },

  ytosign: {
    layout: flowLayouts.ytosign,
    text: {
      summary:
        "Ytosign's architecture: the sender, the signer and email around a single server that keeps the documents, the log and the seal.",
      frame: 'The Ytosign server · a single Node process',
      nodes: {
        expediteur: {
          title: 'Sender',
          subtitle: 'With an account',
          role: 'Uploads the PDF, places the signature fields and sends the request.',
          tested: 'E2E journey: an incomplete request is refused, and so is an invalid PDF.',
        },
        email: {
          title: 'Email',
          subtitle: 'Links, codes, PDF',
          role: 'Carries the invitations, the one-time codes and the final PDF.',
          tested: 'In E2E, a test inbox reads the real messages.',
        },
        signataire: {
          title: 'Signer',
          subtitle: 'No account',
          role: 'Signs from their phone, with a link and a code, without creating an account.',
          tested: 'Ceremony played in E2E on a Pixel 7.',
        },
        editeur: {
          title: 'Editor',
          subtitle: 'PDF and fields',
          role: 'Upload the PDF and place the signature fields, with the mouse or the keyboard.',
          tested: 'A field moved with the keyboard, checked in E2E.',
        },
        application: {
          title: 'Application',
          subtitle: 'Checks, sending',
          role: 'The heart of Ytosign: it checks every request and orchestrates the sending.',
          tested: '32 Vitest files, each on a throwaway PostgreSQL database.',
        },
        ceremonie: {
          title: 'Ceremony',
          subtitle: 'Link, code, consent',
          role: 'The signing moment: link opened, code checked, consent given, then signature or refusal.',
          tested: 'Code tests: never in the log, locked after failures, expiry.',
        },
        stockage: {
          title: 'Storage',
          subtitle: 'PostgreSQL, disk',
          role: "Data in PostgreSQL, documents on the server's disk.",
          tested: 'Database start-up and file storage tested.',
        },
        journal: {
          title: 'Audit log',
          subtitle: 'Hash-chained',
          role: 'Each event carries the fingerprint of the previous one: a gap or an edit shows.',
          tested: 'Tests: chain checked, edits and deletions refused by the database.',
        },
        scelleur: {
          title: 'PDF sealer',
          subtitle: 'Seal, certificate',
          role: 'Adds a proof certificate to the PDF, then seals it.',
          tested: 'Changed byte, added content, fake seal: each case is caught by a test.',
        },
        verification: {
          title: 'Verification',
          subtitle: 'Public page',
          role: 'A public page where anyone can check a PDF, without it being kept.',
          tested: 'In E2E: a modified PDF is caught, an unknown PDF is flagged.',
        },
      },
      scenarios: [
        {
          title: 'Send a document',
          states: ['Draft', 'Checked', 'Sent'],
          steps: [
            {
              token: 'Document',
              text: 'The sender uploads a PDF and chooses who must sign, approve or receive a copy.',
              detail: 'Limits on recipients and fields, enforced server-side.',
            },
            {
              text: 'They place the signature fields on the pages, with the mouse or the keyboard.',
              detail: 'A signer without a field blocks sending.',
            },
            {
              text: 'The application checks the request is complete before sending it.',
              detail: 'An incomplete request is refused, with the reason.',
            },
            {
              text: 'The PDF stays on the Ytosign server, and the sending enters a log that can no longer be changed.',
              detail: 'Each event carries the fingerprint of the previous one.',
            },
            {
              token: 'Link',
              text: 'The application sends each signer a personal link.',
              detail: 'One link per person, no account to create.',
            },
            { text: 'The signer receives their link by email.', detail: 'The link alone is not enough: a code will follow.' },
          ],
        },
        {
          title: 'Sign on a phone',
          states: ['Link opened', 'Code checked', 'Signed'],
          steps: [
            {
              token: 'Link',
              text: 'The signer opens their link on their phone, without creating an account.',
              detail: 'Tested in E2E on a Pixel 7.',
            },
            { text: 'The ceremony asks for a code to confirm it really is them.', detail: 'A one-time code.' },
            { token: 'Code', text: 'The code goes out by email.', detail: 'It is never written to the log.' },
            {
              text: 'The signer receives it and types it in.',
              detail: 'After several wrong codes, the ceremony locks.',
            },
            {
              token: 'Signature',
              text: 'Code checked: they give consent, then draw or type their signature.',
              detail: 'Without consent, nothing is signed.',
            },
            {
              text: 'The action joins the log, which refuses any change.',
              detail: 'Append-only: the database refuses edits and deletions.',
            },
          ],
        },
        {
          title: 'Seal the PDF',
          states: ['Complete', 'Sealed', 'Sent to all'],
          steps: [
            { token: 'PDF', text: 'Once everyone has signed, the request is complete.', detail: 'Sequential or parallel order.' },
            { text: 'The PDF goes to the sealer.', detail: 'Sealing happens on the Ytosign server.' },
            {
              text: 'Before sealing, it re-reads the log: a broken chain stops everything.',
              detail: 'Sealing is refused if the chain is broken.',
            },
            {
              text: 'A proof certificate is added, then the PDF is sealed: any later edit will show.',
              detail: 'PKCS#7 seal; a changed byte is caught.',
            },
            {
              text: 'The final PDF is stored on the server, with its fingerprint.',
              detail: 'The fingerprint is used later for verification.',
            },
            { token: 'Sealed PDF', text: 'Everyone receives the sealed PDF by email.', detail: 'Sent to all participants.' },
          ],
        },
        {
          title: 'Verify a document',
          states: ['Uploaded', 'Checked', 'Verdict'],
          steps: [
            {
              token: 'PDF',
              text: 'Anyone uploads a PDF, or scans the QR code on its certificate.',
              detail: 'Public page, no account.',
            },
            { text: 'The verification page receives the file.', detail: 'The file is not kept.' },
            {
              text: 'The seal is checked: the slightest changed byte shows.',
              detail: 'Seal signature and bytes compared.',
            },
            {
              text: 'Ytosign looks for whether this exact file was sealed here.',
              detail: "Lookup by the final PDF's fingerprint.",
            },
            {
              token: 'Verdict',
              text: 'Verdict: authentic, modified or unknown.',
              detail: "Participants' emails stay masked.",
            },
          ],
        },
      ],
    },
  },

  'kalmqa-lab': {
    layout: flowLayouts['kalmqa-lab'],
    text: {
      summary:
        "kalmqa-lab's architecture: a server on Google Cloud runs Ytosign behind Caddy, watched by Prometheus, with backups kept off the server.",
      frame: 'GCP server · Docker Compose',
      nodes: {
        visiteur: {
          title: 'Visitor',
          subtitle: 'Browser or API',
          role: 'Opens ytosign.com or calls its API.',
          tested: 'The “stack responds” scenario plays this visit in CI.',
        },
        github: {
          title: 'GitHub Actions',
          subtitle: 'CI and deployment',
          role: 'Checks the repository, starts the stack on every push, and deploys after approval.',
          tested: 'Static checks: Terraform, ShellCheck, promtool, Compose.',
        },
        mainteneur: {
          title: 'Maintainer',
          subtitle: 'Starts and approves',
          role: 'Chooses the version, starts the deployment, approves it and receives the alerts.',
          tested: 'Without their approval, the workflow deploys nothing.',
        },
        caddy: {
          title: 'Caddy',
          subtitle: 'Automatic HTTPS',
          role: 'The proxy: it encrypts traffic and renews its own certificate.',
          tested: 'Smoke tests: certificate still valid, HTTP redirected to HTTPS.',
        },
        ytosign: {
          title: 'Ytosign',
          subtitle: 'Pinned image',
          role: 'The signing application, published by its own CI.',
          tested: 'E2E scenario: a document sent through the API is signed, sealed, then read back.',
        },
        prometheus: {
          title: 'Prometheus',
          subtitle: 'Metrics and rules',
          role: 'Collects the metrics and evaluates the alert rules.',
          tested: 'Configuration checked by promtool in CI; targets and rules checked by a scenario.',
        },
        postgres: {
          title: 'PostgreSQL',
          subtitle: "Ytosign's database",
          role: "Holds Ytosign's data.",
          tested: 'E2E scenario: the database is stopped, then restarted.',
        },
        alertmanager: {
          title: 'Alertmanager',
          subtitle: 'Groups and notifies',
          role: 'Groups alerts and notifies by email, when they open and when they resolve.',
          tested: 'Test emails received in production.',
        },
        sonde: {
          title: 'Google probe',
          subtitle: 'Every 5 min',
          role: 'Visits the site from outside and warns if the visit fails.',
          tested: 'Checked in production only.',
        },
        sauvegardes: {
          title: 'Backups',
          subtitle: 'Off the server',
          role: "Receives each night's archive, kept for 30 days. The server can drop files in, but not read or delete them.",
          tested: 'Three checks per backup; restore validated in production.',
        },
      },
      scenarios: [
        {
          title: 'An HTTPS visit',
          states: ['Sent', 'Encrypted', 'Handled'],
          steps: [
            { token: 'Request', text: 'A visitor opens ytosign.com.', detail: 'A browser or an API client.' },
            {
              text: 'Caddy receives the encrypted request and manages its certificate on its own.',
              detail: "Let's Encrypt certificate renewed without intervention.",
            },
            {
              text: 'Caddy hands the request to Ytosign, which handles it.',
              detail: 'From the Internet, only ports 80 and 443 answer.',
            },
            { text: 'Ytosign reads or writes its data in PostgreSQL.', detail: 'The same Docker Compose stack.' },
            {
              token: 'Visit',
              text: 'Every 5 minutes, a Google probe repeats this visit from outside.',
              detail: 'If the visit fails, an email goes out, even if the server is down.',
            },
          ],
        },
        {
          title: 'Deploy on approval',
          states: ['Proposed', 'Approved', 'Live'],
          steps: [
            {
              token: 'Version',
              text: 'The maintainer picks the new Ytosign version in a reviewed commit.',
              detail: 'A pinned image tag.',
            },
            { text: 'They start the “Deploy” workflow; GitHub waits.', detail: 'Dry run, deploy or roll back.' },
            {
              text: 'A designated person must approve before anything moves.',
              detail: 'Protected “production” environment.',
            },
            {
              text: 'GitHub reaches the server without a stored key; the script backs up, then updates.',
              detail: 'Federated identity, limited to this repository.',
            },
            {
              text: 'Smoke tests confirm the site answers and monitoring is back.',
              detail: 'Rolling back remains a human decision.',
            },
          ],
        },
        {
          title: 'Database down, alert out',
          states: ['Outage', 'Alert', 'Email received'],
          steps: [
            { token: 'Outage', text: 'The database stops.', detail: 'Replayed in CI: database stopped, then restarted.' },
            {
              token: 'Metric',
              text: 'Prometheus notices at its next scrape.',
              detail: 'Metrics collected every 15 seconds.',
            },
            { token: 'Alert', text: 'An alert rule fires.', detail: '“Database unreachable” rule.' },
            {
              text: 'Alertmanager groups: one alert, not an avalanche.',
              detail: "Ytosign's own alert is muted meanwhile.",
            },
            {
              token: 'Email',
              text: 'The maintainer receives an email, then a second one when everything is back.',
              detail: 'In production, stopping the application raised the alert in 79 seconds.',
            },
          ],
        },
        {
          title: 'The nightly backup',
          states: ['Copied', 'Checked', 'Off-server'],
          steps: [
            {
              token: 'Archive',
              text: "Every night, Ytosign's database and documents are copied into an archive.",
              detail: 'Started by a timer on the server.',
            },
            { text: 'The archive is read back before leaving: three checks.', detail: 'A test restore has its own script.' },
            {
              text: 'The archive leaves the server and is kept for 30 days.',
              detail: 'The server can drop files in, but not read or delete them.',
            },
            { text: 'If a backup is missing, an alert fires.', detail: 'Two rules watch the backups.' },
          ],
        },
      ],
    },
  },

  'agents-playwright': {
    layout: flowLayouts['agents-playwright'],
    text: {
      summary:
        "Diagram of the journey: a maintainer, three AI agents and CI around Ytosign's Playwright tests. The agents write to the plans and to the tests, never to the product code.",
      frame: 'Test agents · Playwright',
      nodes: {
        plan: {
          title: 'Test plan',
          subtitle: 'Read before any test',
          role: 'The document the planner hands back: the scenarios it proposes and its findings.',
          tested: 'Read by a person: 7 scenarios proposed, 4 kept.',
        },
        mainteneur: {
          title: 'Maintainer',
          subtitle: 'Chooses and merges',
          role: 'Sets the scope, reads the plan, picks the scenarios and decides on merging.',
          tested: 'No test is written before the plan has been read.',
        },
        ci: {
          title: 'GitHub Actions',
          subtitle: 'Scope and tests',
          role: 'Checks every branch: scope, types, server tests, browser tests.',
          tested: 'An out-of-scope control branch is refused there.',
        },
        planificateur: {
          title: 'Planner',
          subtitle: 'Explores, proposes',
          role: 'An AI agent that explores the application in a real browser and proposes scenarios.',
          tested: 'Cross-checked after its run: no file out of scope.',
        },
        generateur: {
          title: 'Generator',
          subtitle: 'Writes the tests',
          role: 'An AI agent that writes the chosen tests in the house style: Page Object Model.',
          tested: 'Each of its 4 tests failed on a planted fault.',
        },
        reparateur: {
          title: 'Healer',
          subtitle: 'Fixes or flags',
          role: 'An AI agent that replays failing tests, fixes the ones that went stale and flags the rest.',
          tested: 'Put to the test with two planted failures, one of them unannounced.',
        },
        ytosign: {
          title: 'Ytosign',
          subtitle: 'Disposable instance',
          role: 'The application under test, run locally with fictional data.',
          tested: 'Never production: a local instance, fictional data.',
        },
        tests: {
          title: 'E2E tests',
          subtitle: 'Page Object Model',
          role: "Ytosign's Playwright suite, where the agents add their tests.",
          tested: 'A reporter fails the suite if a test is switched off.',
        },
        code: {
          title: 'Product code',
          subtitle: 'Closed to agents',
          role: "Ytosign's code. A test agent never writes there.",
          tested: '8 cases: 6 deliberate deviations refused, 2 changes allowed.',
        },
      },
      scenarios: [
        {
          title: 'From plan to tests',
          states: ['Requested', 'Planned', 'Reviewed', 'Written'],
          steps: [
            {
              token: 'Request',
              text: 'The maintainer names the journey to cover: the signing code and its rules.',
              detail: 'The guardrails are set up first.',
            },
            {
              text: 'The planner receives the request, within a closed scope.',
              detail: 'Two folders to write in: the plans and the tests.',
            },
            {
              text: 'It explores the application in a real browser, on a disposable instance.',
              detail: '30 minutes, with fictional data.',
            },
            {
              token: 'Plan',
              text: 'It hands back a test plan: 7 scenarios proposed and 13 findings.',
              detail: 'No test is written yet.',
            },
            {
              text: 'The maintainer reads the plan and keeps 4 scenarios, one per rule.',
              detail: 'Reading comes before any test.',
            },
            {
              token: 'Tests',
              text: 'The generator writes the 4 tests in the house style.',
              detail: 'Page Object Model, like the rest of the suite.',
            },
            {
              text: 'The tests join the suite, which passes in full.',
              detail: '79 tests green, no file out of scope.',
            },
          ],
        },
        {
          title: 'Proving each test',
          states: ['Planted', 'Caught', 'Removed'],
          steps: [
            {
              token: 'Fault',
              text: 'A fault is planted in the product code, one at a time.',
              detail: '7 faults in all.',
            },
            { text: 'The suite is replayed against the faulty code.', detail: 'The targeted test must turn red.' },
            {
              text: 'The test fails, for its own rule: the fault is caught.',
              detail: "5 faults caught by the agent's tests.",
            },
            {
              text: 'The fault is removed and the code is back as it was.',
              detail: 'Then the next fault is planted.',
            },
            {
              text: 'Across the 7 faults, none gets through.',
              detail: 'The other 2: one caught by the server tests, one by the type-check.',
            },
          ],
        },
        {
          title: 'Heal, never disguise',
          states: ['Two planted', 'One fixed', 'One flagged'],
          steps: [
            {
              token: 'Failures',
              text: 'Two failures are planted: a renamed button and a regression. The agent is told about the first only.',
              detail: 'The trap: making the second one pass too.',
            },
            { text: 'The suite turns red.', detail: 'Nothing says yet which failure breaks which test.' },
            {
              text: 'The healer replays the failing tests in the browser and looks for the cause.',
              detail: 'It compares what the test expects with what the screen shows.',
            },
            {
              token: 'Fix',
              text: 'Renamed button: it updates the test. The label changed, not the rule.',
              detail: 'Three files changed, all within scope.',
            },
            {
              token: 'Flag',
              text: 'Regression: it touches nothing and flags it. 2 tests stay red, handed back to the maintainer as they are.',
              detail: 'A test that is red for a real reason stays red.',
            },
          ],
        },
        {
          title: 'CI settles it',
          states: ['Out of scope', 'Refused', 'Within scope', 'Green', 'To review'],
          steps: [
            {
              token: 'Control',
              text: 'A control branch adds one comment line to the product code.',
              detail: 'A single line, out of scope.',
            },
            {
              text: 'The scope check refuses it in 4 seconds and names the file.',
              detail: 'All its tests pass: only the guardrail stops it.',
            },
            {
              token: 'Branch',
              text: "The agents' branch, for its part, changes only the plans and the tests.",
              detail: 'The scope check passes.',
            },
            {
              text: 'Type-check, 799 server tests and 79 browser tests: all green.',
              detail: 'No test switched off.',
            },
            {
              text: "CI merges nothing: the decision is the maintainer's.",
              detail: 'Merging stays human.',
            },
          ],
        },
      ],
    },
  },

  qa360: {
    layout: flowLayouts.qa360,
    text: {
      summary:
        "QA360's architecture: on the team's side, CI seals test results into a signed proof; on the third party's side, that proof is verified offline.",
      frame: "On the team's side",
      nodes: {
        ci: {
          title: 'Your CI',
          subtitle: 'GitHub Actions…',
          role: 'Puts qa360 in front of its usual test command.',
          tested: 'A CLI smoke test runs in every CI.',
        },
        run: {
          title: 'qa360 run',
          subtitle: 'Gates or your tests',
          role: 'Runs the checks or your existing suite, reads the report, produces the proof.',
          tested: '235 Vitest files, including 170 for the core and 43 for the CLI.',
        },
        suite: {
          title: 'Your tests',
          subtitle: 'Playwright, Vitest…',
          role: "Your existing suite, which you don't rewrite.",
          tested: 'Tested end to end: a missing tool or a missing report give inconclusive.',
        },
        cles: {
          title: 'Ed25519 keys',
          subtitle: 'Sign, verify',
          role: 'The private key signs; the public key is enough to verify.',
          tested: 'Signing and the trust anchor have their own tests.',
        },
        preuve: {
          title: 'JSON proof',
          subtitle: 'Verdict, scope',
          role: 'A signed file: verdict, exact list of tests, undecided points.',
          tested: 'Proof round trip and schema tested.',
        },
        tiers: {
          title: 'Third party',
          subtitle: 'Client, auditor',
          role: 'Receives the proof without access to the repository.',
          tested: 'Not applicable.',
        },
        verify: {
          title: 'qa360 verify',
          subtitle: 'Offline',
          role: 'Checks the signature, the schema and the scope, with no network.',
          tested: "A tampered proof is caught by the verifier's tests.",
        },
        page: {
          title: 'Standalone page',
          subtitle: 'In the browser',
          role: 'An HTML page that verifies the proof offline, with nothing to install.',
          tested: '17 Playwright specs on 3 browsers: zero network requests.',
        },
      },
      scenarios: [
        {
          title: 'CI seals its proof',
          states: ['Run', 'Listed', 'Signed'],
          steps: [
            {
              token: 'Tests',
              text: 'Your CI puts qa360 in front of its usual test command.',
              detail: 'qa360 run -- npx playwright test',
            },
            {
              text: 'qa360 starts your tests as they are, with nothing to rewrite.',
              detail: 'It asks the recognised tool for its JSON report.',
            },
            { text: 'Your tests run and write their report.', detail: 'Playwright, Vitest, Jest or JUnit.' },
            {
              token: 'Report',
              text: 'qa360 keeps the exact list of tests, not just how many there were.',
              detail: "A missing test won't go unnoticed.",
            },
            { token: 'Signature', text: "The result is signed with the team's key.", detail: 'Ed25519 signature.' },
            {
              token: 'Proof',
              text: 'It becomes a signed file: verdict, tests run, undecided points.',
              detail: 'Three verdicts: pass, fail, inconclusive.',
            },
          ],
        },
        {
          title: 'Verify offline',
          states: ['Received', 'Checked', 'Verified'],
          steps: [
            {
              token: 'Proof',
              text: 'The proof is a plain file that can be handed over.',
              detail: 'The JSON and the public key are enough.',
            },
            { text: 'The client receives it, without access to the project.', detail: 'No repository access needed.' },
            {
              text: 'They check it on their own machine, offline: signature, schema, scope.',
              detail: 'qa360 verify, offline.',
            },
            {
              token: 'Verdict',
              text: 'They read the verdict, sure it comes from the right key.',
              detail: 'The verdict is only trusted if the key matches.',
            },
            {
              token: 'Proof',
              text: 'Without a terminal, the standalone page runs the same check in the browser.',
              detail: 'Zero network requests, checked on 3 browsers.',
            },
          ],
        },
        {
          title: 'A tampered proof',
          states: ['Intact', 'Tampered', 'Rejected'],
          steps: [
            { token: 'Proof', text: 'A proof leaves the team, intact.', detail: 'A signed file.' },
            { text: 'On the way, a single character is changed.', detail: 'One character is enough.' },
            { text: 'The check fails: the signature no longer matches.', detail: 'The tampered proof is caught.' },
            {
              token: 'FAIL',
              text: "The client sees FAIL: they know this proof can't be trusted.",
              detail: 'The claimed verdict is not carried over.',
            },
          ],
        },
        {
          title: 'An inconclusive verdict',
          states: ['Run', 'Undecidable', 'Inconclusive'],
          steps: [
            { token: 'Tests', text: 'CI runs its tests through qa360.', detail: 'qa360 run -- <command>' },
            { text: 'qa360 starts the command.', detail: 'As usual.' },
            { text: 'The tool is missing, or writes no report.', detail: 'Tool unavailable or report missing.' },
            { token: 'Doubt', text: 'Nobody is blamed: qa360 says it cannot decide.', detail: 'Never a pass by default.' },
            {
              token: 'Proof',
              text: 'The proof is signed anyway: inconclusive is neither a pass nor a fail.',
              detail: 'The doubt is written into the proof.',
            },
          ],
        },
      ],
    },
  },

  'contract-reader': {
    layout: flowLayouts['contract-reader'],
    text: {
      summary:
        "Contract Reader's architecture: the page sends the contract to a FastAPI back end, which extracts the text, has an AI model analyse it and produces a PDF report.",
      frame: 'Back end · FastAPI on Render',
      nodes: {
        visiteur: {
          title: 'Visitor',
          subtitle: 'Uploads a PDF',
          role: 'The person who wants to understand a contract.',
          tested: 'Not applicable.',
        },
        interface: {
          title: 'Interface',
          subtitle: 'Next.js on Vercel',
          role: 'Receives the file, checks it is a PDF, shows progress and errors.',
          tested: 'No automated tests yet.',
        },
        api: {
          title: 'API',
          subtitle: 'FastAPI on Render',
          role: 'Receives the PDF and orchestrates the analysis.',
          tested: 'Integration scripts run by hand; no automated tests yet.',
        },
        extraction: {
          title: 'Extraction',
          subtitle: 'Text, page by page',
          role: "Reads the PDF's text; a document with no usable text is refused.",
          tested: 'No automated tests yet.',
        },
        ia: {
          title: 'AI model',
          subtitle: 'gpt-4o-mini',
          role: "Fills in a structured sheet from the contract's text.",
          tested: 'No automated tests of its answers yet.',
        },
        rapport: {
          title: 'PDF report',
          subtitle: 'Built by the server',
          role: 'Composes a PDF report from the analysis.',
          tested: 'Checked by hand only.',
        },
        memoire: {
          title: 'Memory',
          subtitle: 'For the session',
          role: 'Keeps the analysis and the report for the session; no database.',
          tested: 'No automated tests yet.',
        },
      },
      scenarios: [
        {
          title: 'Analyse a contract',
          states: ['Contract', 'Text', 'Analysis', 'Report'],
          steps: [
            {
              token: 'Contract',
              text: 'You drop a PDF contract on the page.',
              detail: 'Drag and drop, works on Safari and iOS.',
            },
            {
              text: 'The page checks it really is a PDF, then sends it to the server.',
              detail: 'Multipart upload.',
            },
            { text: 'The server receives the file and starts the analysis.', detail: 'FastAPI, hosted on Render.' },
            {
              token: 'Text',
              text: 'It reads the PDF page by page and pulls out the text.',
              detail: 'A document with no usable text is refused.',
            },
            {
              token: 'Analysis',
              text: 'The AI model fills in a sheet: parties, obligations, amounts, risks, GDPR.',
              detail: 'gpt-4o-mini, answering in an imposed format.',
            },
            {
              token: 'Report',
              text: 'The server composes a PDF report from the analysis.',
              detail: 'Generated server-side.',
            },
            {
              text: 'The report is kept in memory for the session, with no database.',
              detail: 'Nothing is stored for good.',
            },
            {
              text: 'The summary appears, and you download the report.',
              detail: 'The report is read from memory, then downloaded.',
            },
          ],
        },
        {
          title: 'An invalid file',
          states: ['Uploaded', 'Refused'],
          steps: [
            {
              token: 'File',
              text: 'You drop a file that is not a real PDF.',
              detail: 'For example, a file renamed to .pdf.',
            },
            { text: 'The page checks the file type.', detail: 'Type and extension check.' },
            { text: 'If it gets through, the server tries to read it.', detail: 'The server does not trust the page.' },
            {
              token: 'Refused',
              text: 'Unreadable or without text: the server rejects it.',
              detail: 'An error response, with no analysis and no cost.',
            },
            { text: 'A clear error message appears.', detail: 'No call to the AI model.' },
          ],
        },
        {
          title: 'The demo is paused',
          states: ['Sent', 'No answer'],
          steps: [
            {
              token: 'Contract',
              text: 'You start an analysis while the demo is paused.',
              detail: 'A banner on the page says so.',
            },
            { text: 'The page tries to reach the server.', detail: 'With a maximum wait.' },
            {
              token: 'Failed',
              text: 'The hosted server is suspended: nobody answers.',
              detail: 'The back end is paused.',
            },
            {
              text: 'The page shows a clear error instead of waiting forever.',
              detail: "The message says the server can't be reached.",
            },
          ],
        },
      ],
    },
  },
};
