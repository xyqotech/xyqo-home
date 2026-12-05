import type { ProjectSlug, ProjectStory } from './types';
import { shots } from './story-shots';

/** English version of stories.fr.ts: same facts, same structure. */
export const storiesEn: Partial<Record<ProjectSlug, ProjectStory>> = {
  qa360: {
    audience: 'Teams that hand test results to someone outside: a client, an auditor, another team.',
    before:
      'A report saying "42 tests passed" tells you neither which tests ran nor whether it was edited. Whoever receives it has to take the team\'s word for it.',
    after:
      'QA360 seals the result in a signed proof: the verdict, the exact list of tests and what could not be decided. Anyone can verify it offline, without installing QA360.',
    context:
      'QA360 turns two pillars of my expertise into a product: quality gates in CI, and quality reporting that a third party can check.',
    steps: [
      {
        icon: 'install',
        title: 'Install the tool',
        text: 'A command-line tool for Node.js 20 or later. qa360 init detects your test tools and prepares the configuration.',
      },
      {
        icon: 'terminal',
        title: 'Run the tests under seal',
        text: 'qa360 run -- npx playwright test runs your usual suite and records the exact list of tests, not just how many there were.',
        shot: {
          ...shots.qa360.terminal,
          alt: 'Real output of qa360 run -- npx playwright test on a demo project: three tests pass, one is skipped, then the proof is signed with Ed25519 and seals all four tests.',
        },
      },
      {
        icon: 'seal',
        title: 'Get a signed proof',
        text: 'A signed file: a pass, fail or inconclusive verdict, the scope tested and what was left undecided.',
      },
      {
        icon: 'share',
        title: 'Hand it over',
        text: 'The file and the public key, or a self-contained HTML page for a recipient who does not have QA360.',
        shot: {
          ...shots.qa360.pageAutonome,
          alt: 'The self-contained HTML page, opened offline with the public key: PASS verdict, the proof is intact and the key that signed it is corroborated (page in French).',
        },
      },
      {
        icon: 'verify',
        title: 'The recipient verifies',
        text: 'Offline, on a machine that has never seen the project: if a single byte changed, verification fails.',
        shot: {
          ...shots.qa360.preuveAlteree,
          alt: 'The same proof with a single character changed: FAIL verdict, the signature no longer matches (page in French).',
        },
      },
    ],
    decisions: [
      {
        choice: 'Seal the list of tests, not their count',
        why: '"42 passed" reads the same when a test file has quietly disappeared. With the list sealed, qa360 diff names the missing test.',
      },
      {
        choice: 'A third verdict: inconclusive',
        why: '"No failure" does not mean "everything was checked". When the tool cannot decide, it says so, and never reports it as a success.',
      },
      {
        choice: 'A verifier that makes no network request',
        why: 'It works in a file opened offline, where a client opens a proof received by email. A test trap fails on any request.',
      },
    ],
    recruiter: [
      'Design a complete quality tool: proof format, signature, CLI and web verifier',
      'Test it like a security tool: 235 Vitest files and 17 Playwright specs across Chromium, Firefox and WebKit',
      'Reason in risks: separate what passed, what failed and what we do not know',
    ],
    client: [
      'Set up measurable quality gates in your CI',
      'Make your test results readable and verifiable by a client or a Go/NoGo committee',
    ],
    cta: 'Do your test results need to convince a client or a committee?',
    glossary: [
      {
        term: 'Signed proof',
        definition:
          'A file that describes the result, with a digital signature: if one line changes, the signature no longer matches.',
      },
      {
        term: 'Public key',
        definition: 'What you share so others can check the signature. It cannot be used to sign in your name.',
      },
      {
        term: 'Inconclusive',
        definition: 'The tool could not decide, and says so instead of guessing.',
      },
      {
        term: 'Quality gate',
        definition: 'An automatic check in the delivery pipeline: if it fails, the delivery stops.',
      },
    ],
  },
  senbimo: {
    audience: 'In Senegal: travellers and hosts for short stays, owners and tenants for long-term rentals.',
    before:
      '"Send me a deposit on Wave" is the first step of rental scams. And entrusting a property means a mandate, a lease, a deposit and rents to keep track of.',
    after:
      'SenBimo brings it all into one product: booking without an account, messaging that blocks requests for money, and a property management journey from the mandate to a lease signed online.',
    context:
      'My most complete product, live at senbimo.com. Its leases are signed with Ytosign, my electronic signature product, through its API.',
    steps: [
      {
        icon: 'home',
        title: 'The owner entrusts the property',
        text: 'They fill in a form without creating an account. The team reviews the file and visits the property.',
        shot: {
          ...shots.senbimo.confier,
          alt: 'The public “Entrust us with your property” form, filled in by a fictional owner, Isabel Ferreira, for a three-room flat in Mermoz: no account to create (interface in French).',
        },
      },
      {
        icon: 'contract',
        title: 'They sign the mandate',
        text: 'With a one-time code, after reading the whole document.',
        shot: {
          ...shots.senbimo.mandat,
          alt: 'In the owner space, the end of the mandate and then the signing box: the one-time code entered, the consent box ticked, the “Sign my mandate” button (interface in French).',
        },
      },
      {
        icon: 'users',
        title: 'Candidates apply',
        text: 'The property is published. Each application is scored, and the owner picks the tenant.',
        shot: {
          ...shots.senbimo.candidats,
          alt: "On the owner's side, three scored applications with their documents; Isabel Ferreira is about to pick Elena Petrova, and the screen warns that the other applications will be declined (interface in French).",
        },
      },
      {
        icon: 'seal',
        title: 'The lease is signed online',
        text: 'Ytosign collects the signatures; SenBimo downloads the sealed PDF, checks its fingerprint and marks the lease as signed.',
        shot: {
          ...shots.senbimo.bail,
          alt: "On the owner's side, the chosen applicant, Elena Petrova, and the lease out for online signing, one signature out of two collected. On this local instance, Ytosign is replaced by its test double (interface in French).",
        },
      },
      {
        icon: 'wallet',
        title: 'Deposit, rents and payouts tracked',
        text: 'Every movement goes into an accounting journal that can be neither edited nor erased.',
        shot: {
          ...shots.senbimo.loyers,
          alt: "The tenant's space: rent, a deposit partly paid with the schedule for the rest, the lease period, then the rents, the first one paid with its receipt (interface in French).",
        },
      },
    ],
    decisions: [
      {
        choice: 'Messaging that blocks requests for money',
        why: 'SenBimo does not collect the payment for the stay, so protection comes from design. Contact details are masked, and a request for a deposit is refused with an explanation.',
      },
      {
        choice: 'Statuses guarded by the database',
        why: 'A booking, a mandate or a lease cannot move into a forbidden state, not even through a bug or direct database access.',
      },
      {
        choice: 'Settings without redeploying',
        why: 'Rates and features change from the back office: nothing is decided in code on launch day.',
      },
    ],
    recruiter: [
      'Run a real product alone, from idea to production: product, development, QA and operations',
      'A complete test pyramid, run on every PR: 217 Vitest files, 42 pgTAP files, 20 E2E journeys',
      'Turn local business rules into safeguards: statuses, deposits, leases',
    ],
    client: [
      'Build the test strategy of a product, from the database to the mobile journey',
      'Automate reliable Playwright journeys, with the keyboard and on mobile',
    ],
    cta: 'A product to make reliable before launch?',
    glossary: [
      {
        term: 'RLS',
        definition: 'A database rule that refuses, row by row, any unauthorised access.',
      },
      {
        term: 'pgTAP',
        definition: 'Automated tests written inside the database itself, to check its rules.',
      },
      {
        term: 'Append-only journal',
        definition: 'Lines can be added, never edited or erased.',
      },
      {
        term: 'E2E journey',
        definition: 'A robot that uses the site like a real visitor, from the start to the end of a scenario.',
      },
    ],
  },
  ytosign: {
    audience:
      'Companies, small businesses and individuals who get documents signed and want solid evidence, without forcing their signers to create an account.',
    before:
      'Online signature services often require signers to create an account and senders to pay a subscription, and their evidence is hard to check without them.',
    after:
      'On ytosign.com, the signer gets a link and a code by email, signs on their phone, and everyone receives a sealed PDF that anyone can verify.',
    context:
      'SenBimo uses it to get its leases signed, and kalmqa-lab deploys and monitors it in production at ytosign.com.',
    steps: [
      {
        icon: 'upload',
        title: 'Prepare the request',
        text: 'Upload the PDF and add the recipients: signers, approvers or people in copy, one after another or in parallel.',
        shot: {
          ...shots.ytosign.envoi,
          alt: 'The recipients of a fictional request: David Klein signs first, Sofia Rossi approves next, the accounting team gets a copy at the end (interface in French).',
        },
      },
      {
        icon: 'fields',
        title: 'Place the fields',
        text: 'Put the signature boxes on the document, with the mouse or the keyboard.',
        shot: {
          ...shots.ytosign.champs,
          alt: 'A signature box placed for David Klein under the “client” line, on the last page of the contract (interface in French).',
        },
      },
      {
        icon: 'mail',
        title: 'The signer gets a link',
        text: 'They open their personal link and confirm their email with a 6-digit code: valid for 10 minutes, 5 attempts at most.',
        shot: {
          ...shots.ytosign.lien,
          alt: 'On a phone, the page David Klein opens from his personal link: Claire Martin sends him the contract, with a message, then the contract to read (interface in French).',
        },
      },
      {
        icon: 'phone',
        title: 'They sign on their phone',
        text: 'They tick the consent box, then draw or type their signature. They can also decline, giving a reason.',
        shot: {
          ...shots.ytosign.signature,
          alt: 'On a phone: the code received by email entered, the signature drawn, the consent box ticked, just before signing (interface in French).',
        },
      },
      {
        icon: 'seal',
        title: 'Everyone gets the sealed PDF',
        text: 'With an evidence certificate and a QR code. Anyone can then verify the document online, without it being stored.',
        shot: {
          ...shots.ytosign.verification,
          alt: "Ytosign's verification page: authentic and intact document, with its fingerprint, the sealing date and what each participant did (interface in French).",
        },
      },
    ],
    decisions: [
      {
        choice: 'No account for signers',
        why: 'A personal link and a code received by email are enough: nothing to install, no password to remember.',
      },
      {
        choice: 'A hash-chained audit trail',
        why: 'Each event holds the fingerprint of the previous one: an edit or a deletion breaks the chain, and the database refuses to make them.',
      },
      {
        choice: 'A legal level stated plainly',
        why: 'A simple electronic signature with an evidence file, never presented as "qualified". For some acts (property, family, notarial), it is better to ask a lawyer.',
      },
    ],
    recruiter: [
      'Design a product where evidence matters: hash-chained audit trail, PKCS#7 seal, published threat model',
      'Test against a real database: 32 Vitest files, each in its own disposable PostgreSQL database, and 10 Playwright specs on Chrome and Pixel 7',
      'Ship cleanly: a Docker image started and checked before every release',
    ],
    client: [
      'Automate your critical journeys, on desktop and on mobile',
      'Keep your API and its documentation in sync with OpenAPI contract tests',
    ],
    cta: 'A critical journey to make reliable?',
    glossary: [
      {
        term: 'Evidence file',
        definition:
          'Everything recorded around a signature (log, fingerprints, certificate): it proves who signed what, and when.',
      },
      {
        term: 'PKCS#7 seal',
        definition: 'A digital signature placed on the final PDF: if a single byte changes, it no longer matches.',
      },
      {
        term: 'Simple or qualified signature',
        definition: 'A simple one relies on an evidence file; a qualified one requires a qualified trust service provider.',
      },
      {
        term: 'One-time code',
        definition: 'A code sent by email, valid only once and for a short time.',
      },
    ],
  },
  'kalmqa-lab': {
    audience:
      'Teams who want to see a realistic production setup, and learners of KalmQA, my free training on DevOps and testing.',
    before:
      'An application deployed by hand goes down without warning: nobody knows whether the alert will fire on the day of the outage, or whether the backups can be restored.',
    after:
      'kalmqa-lab describes the server as code, monitors Ytosign, backs it up every night and, on every change, starts the whole stack in CI to inject a real outage. Deployment starts from a button in GitHub, after approval, and ends with smoke tests.',
    context:
      "It is the infrastructure behind Ytosign in production, which SenBimo calls to get its leases signed. Its repository is public: everything described here can be checked on GitHub.",
    steps: [
      {
        icon: 'cloud',
        title: 'The server is described as code',
        text: 'Terraform creates the network, firewall, static address, machine and backup bucket on Google Cloud. Nothing is clicked by hand.',
      },
      {
        icon: 'pipeline',
        title: 'Every change is put to the test',
        text: 'CI reads the files, then starts the whole stack and runs three scenarios against it, including an injected database outage.',
        shot: {
          ...shots['kalmqa-lab'].ciPile,
          alt: 'A CI run on GitHub Actions: the stack started, the scenarios played, then the smoke tests, every step passed (step names in French).',
        },
      },
      {
        icon: 'diff',
        title: 'Deploying: a button, an approval',
        text: "Change the tag of Ytosign's image in a reviewed commit, then launch the deployment from GitHub. Once approved, a script backs up, updates and runs the smoke tests. Rolling back stays a decision, never an automatism.",
        shot: {
          ...shots['kalmqa-lab'].deploiement,
          alt: 'A deployment launched by hand from GitHub, on main, successful after the production environment was approved.',
        },
      },
      {
        icon: 'monitor',
        title: 'Monitoring keeps watch',
        text: 'Prometheus collects metrics every 15 seconds: site health, database, disk, memory, backups.',
        shot: {
          ...shots['kalmqa-lab'].supervision,
          alt: 'The Grafana “Ytosign — availability” dashboard of a local stack, a few minutes after it started: site up, full availability, response times of a few milliseconds (panel titles in French).',
        },
      },
      {
        icon: 'alert',
        title: 'The alert goes out by email',
        text: 'One email when a problem starts, another when everything is back. Google also visits the site from outside, in case the whole server goes down.',
        shot: {
          ...shots['kalmqa-lab'].alerte,
          alt: "Alertmanager during a database outage injected on a local stack: a single alert, PostgresInjoignable, critical. Ytosign's own alert, a consequence of the same outage, is muted. In production, the alert goes out by email.",
        },
      },
      {
        icon: 'backup',
        title: 'A backup every night',
        text: 'The database and documents leave the server and are kept for 30 days. A restore can be tried in a throwaway database.',
      },
    ],
    decisions: [
      {
        choice: 'The application stays in its own repository',
        why: "As in a company, the infrastructure only uses the image published by Ytosign's CI: the same locally, in CI and in production.",
      },
      {
        choice: 'Monitor what users actually need',
        why: 'The probe visits /healthz, which also checks the database: during a database outage, the login page still answered normally.',
      },
      {
        choice: 'A deployment that waits for a human',
        why: 'It starts from a button then an approval, never on every merge. GitHub reaches the server with no stored key, and rolling back never touches the database.',
      },
      {
        choice: 'Backups the server cannot erase',
        why: 'The server has a single right, dropping files off: even compromised, it can neither read nor delete its backups.',
      },
    ],
    recruiter: [
      'Take an application to production end to end: Terraform, HTTPS, deployment on approval, monitoring, alerts, backups',
      'Test the infrastructure itself: the stack started in CI and put to the test by Playwright scenarios, outage included',
      'Operate with rigour: pinned versions, no committed secret, incidents recorded in a public log',
    ],
    client: [
      'Set up monitoring and alerting for your application, and validate them with injected outages',
      'Build a CI that puts your whole stack to the test before every release',
      'Automate your deployments: preview, approval, smoke tests, and a rehearsed rollback',
    ],
    cta: 'A release process to make reliable?',
    glossary: [
      {
        term: 'Infrastructure as code',
        definition: 'The server, its network and its permissions described in reviewed, versioned files, instead of being clicked in a console.',
      },
      {
        term: 'Terraform',
        definition: "The tool that reads those files and creates or updates the resources at the cloud provider.",
      },
      {
        term: 'Probe',
        definition: 'A program that regularly visits the site like a user, and records whether it answers.',
      },
      {
        term: 'Alertmanager',
        definition: 'The service that turns an alert into an email, and also tells you when it resolves.',
      },
      {
        term: 'Smoke tests',
        definition:
          'A few quick, read-only checks right after a release: does the site answer, does the essential still work?',
      },
    ],
  },
  'agents-playwright': {
    audience: 'Teams that want to hand tests to AI agents without handing them quality.',
    before:
      'An AI agent quickly writes a test that passes. Nothing says whether it checks anything, or what the agent changed along the way to make it pass.',
    after:
      'Three agents plan, write and heal Playwright tests within a closed scope. Each test is proven by a planted fault, CI refuses any deviation, and merging stays my decision.',
    afterTerm: 'With the guardrails',
    context:
      "The ground is real: Ytosign's test suite, in its private repository. The agents add tests there without touching the product code, and the whole journey of 4 December 2026 is recorded in a timestamped log.",
    steps: [
      {
        icon: 'rules',
        title: 'Guardrails first',
        text: 'Before the first agent: a script that refuses any file changed outside the plans and the tests, and a reporter that fails the suite if a test is switched off. Both are put to the test with deliberate deviations.',
      },
      {
        icon: 'search',
        title: 'Plan: the agent explores, I choose',
        text: 'The planner goes through the application in a real browser for 30 minutes, then proposes 7 scenarios. I read the plan before any test and keep 4, one per rule.',
        shot: {
          ...shots['agents-playwright'].planifier,
          alt: 'The browser driven by the planner, on a local Ytosign instance: the signing page of the fictional signer Daniel Weber, a code typed in, the message "Code incorrect." and the current Playwright action, shown as an overlay.',
        },
      },
      {
        icon: 'code',
        title: 'Generate: the agent writes the tests',
        text: 'The generator writes the 4 chosen tests in Page Object Model, like the rest of the suite. It goes from 71 to 79 tests, all green, without a single file out of scope.',
        shot: {
          ...shots['agents-playwright'].generer,
          alt: 'Recording of the generator: after a refusal, Ytosign shows "Vous avez refusé ce document." with the reason typed in, and the fictional signer Daniel Weber moves to "A refusé".',
        },
      },
      {
        icon: 'target',
        title: 'Prove: one fault, one red test',
        text: "A passing test proves nothing until it has failed once. 7 faults are planted in the code, one at a time: 5 are caught by the agent's tests, 1 by the server tests, 1 by the type-check. None gets through.",
      },
      {
        icon: 'diff',
        title: 'Heal, never disguise',
        text: 'Two failures are planted, only one is announced. The healer fixes the test for the renamed button, but refuses to make the regression pass: it flags it and leaves 2 tests red.',
        shot: {
          ...shots['agents-playwright'].reparer,
          alt: 'Recording of the healer: the Ytosign signing form with the button renamed for the exercise, "Envoyer un nouveau code", a wrong code typed in and the message "Code incorrect.".',
        },
      },
      {
        icon: 'merge',
        title: 'CI settles it, merging stays human',
        text: "On GitHub Actions, the agents' branch passes: scope, 799 server tests, 79 browser tests. A control branch, with a single line out of scope, is refused in 4 seconds. CI merges nothing: I review, then I decide.",
      },
    ],
    decisions: [
      {
        choice: 'Guardrails before agents',
        why: 'An agent optimises what it is asked for: making the tests pass. So the scope and the ban on switching off a test are checked by scripts, not left to its goodwill.',
      },
      {
        choice: 'A plan read before any test',
        why: 'A plan reads in a few minutes; mass-written tests do not. Keeping 4 scenarios out of 7 costs less than reviewing what should never have been written.',
      },
      {
        choice: 'A red test is never disguised',
        why: 'A healer that makes every test pass hides regressions. Here, it fixes a test that has gone stale and flags a product that has regressed.',
      },
      {
        choice: 'Merging stays human',
        why: 'CI says what is true: scope respected, tests green. It does not say whether the change is wanted: that decision stays with a person.',
      },
    ],
    recruiter: [
      'Supervise AI agents on a real codebase: closed scope, checks in CI, timestamped log',
      'Prove what a test is worth: 7 faults planted, none gets through',
      'Stay in control: read the plan, choose the scenarios, decide on the merge',
    ],
    client: [
      'Bring AI agents into your Playwright tests, with guardrails checked in CI',
      'Know what your tests are worth: put them to the test with planted faults, one at a time',
    ],
    cta: 'AI agents on your tests?',
    glossary: [
      {
        term: 'Guardrail',
        definition: 'An automatic check the agent cannot get around: here, a scope script and a test reporter.',
      },
      {
        term: 'Planted fault',
        definition:
          'An error introduced on purpose in the code, to check that a test detects it. If the test stays green, it protects nothing.',
      },
      {
        term: 'Control branch',
        definition: 'A branch created to fail: it proves that the check does refuse what it must refuse.',
      },
      {
        term: 'Page Object',
        definition: 'A class that describes a screen and its actions: the tests say what to do, it knows where to click.',
      },
    ],
  },
  'contract-reader': {
    audience: 'People who need to understand a contract without being lawyers, and present it to a board.',
    before: 'Reading a contract to extract what matters takes time and legal expertise.',
    after:
      'Contract Reader turns it into a structured summary in seconds (parties, obligations, financials, risks, GDPR) and a PDF report ready for a board.',
    context:
      'My applied-AI prototype. It shows what I can build around a language model, and says what it still lacks for production.',
    steps: [
      {
        icon: 'upload',
        title: 'Drop the contract',
        text: 'Drag and drop a PDF, including from Safari and iOS.',
      },
      {
        icon: 'text',
        title: 'Extract the text',
        text: 'The server reads the PDF page by page; a document without usable text is rejected.',
      },
      {
        icon: 'sparkles',
        title: 'Analyse it with AI',
        text: 'GPT-4o-mini fills in a strict answer schema, with one rule: never invent, leave it empty when the information is missing.',
      },
      {
        icon: 'search',
        title: 'Read the summary',
        text: "Summary, parties, each side's obligations, financial clauses, governance, risks and missing information.",
      },
      {
        icon: 'report',
        title: 'Download the report',
        text: 'A PDF generated on the server, with a warning: this is not legal advice.',
      },
    ],
    decisions: [
      {
        choice: 'A strict answer schema',
        why: 'The model fills in defined fields instead of writing freely: what it cannot find stays empty rather than invented.',
      },
      {
        choice: 'Sensitive data masked',
        why: 'IBANs, email addresses and phone numbers are replaced with "***MASQUÉ***" (masked) in the summary.',
      },
      {
        choice: 'No database',
        why: 'The analysis is computed on demand and only lives in memory: nothing is saved in a database.',
      },
    ],
    recruiter: [
      'Integrate a language model into a product: instructions, output schema, safeguards',
      'Ship a front end and a back end: Next.js on Vercel, FastAPI on Render',
      'Say what is missing: no automated tests or CI today, and the plan to fix it',
    ],
    client: [
      'Build the test strategy of an AI feature: test cases, expected results, non-regression',
      'Take a prototype to production: API tests, E2E journeys, CI',
    ],
    cta: 'An AI prototype to make reliable?',
    glossary: [
      {
        term: 'Language model',
        definition: "An AI that reads and writes text; here, OpenAI's GPT-4o-mini.",
      },
      {
        term: 'Answer schema',
        definition: 'The list of expected fields and their format, which the model must follow.',
      },
      {
        term: 'GDPR',
        definition: 'The European regulation on personal data; the summary has a section on it.',
      },
    ],
  },
};
