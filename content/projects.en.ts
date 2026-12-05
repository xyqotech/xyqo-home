import type { Project, ProjectSlug } from './types';
import { excerptCode } from './test-excerpts';
import { storiesEn } from './stories.en';
import { flowsEn } from './flows.en';

export const projectsEn: Record<ProjectSlug, Project> = {
  qa360: {
    slug: 'qa360',
    story: storiesEn.qa360,
    flow: flowsEn.qa360,
    name: 'QA360',
    pitch: 'A test result you can hand to someone who does not trust you.',
    badge: { label: 'MIT license · v3.0.0', tone: 'info' },
    proof: 'Ed25519-signed test proofs that a third party can verify offline. Three verdicts: pass, fail, inconclusive.',
    stack: ['TypeScript', 'Node.js 20+', 'Ed25519', 'Playwright', 'pnpm'],
    period: 'Since October 2025',
    role: 'Founder: design, development, testing and release',
    repo: { visibility: 'private', license: 'MIT license' },
    links: [],
    problem:
      '"42 passed" reads the same whether or not those 42 tests cover the same ground as yesterday: a suite that quietly loses a file stays green. And nobody outside the team can check what was actually tested.',
    features: [
      "qa360 run executes a pack's gates and signs an Ed25519 JSON proof: the verdict, the exact perimeter and what could not be decided.",
      'qa360 run -- npx playwright test seals the list of tests your existing suite reported, not just their count.',
      'qa360 verify checks the signature, schema and sealed perimeter offline, on a machine that has never seen the repository.',
      'qa360 diff names the test that left between two attestations.',
      'Three verdicts: inconclusive is never folded into a success or an accusation, and never exits 0.',
      'qa360 audit crawls an application from its URL and verifies what it finds, in one gesture.',
    ],
    architecture: [
      { label: 'Your CI' },
      { label: 'qa360 run', detail: 'gates or existing suite' },
      { label: 'JSON proof', detail: 'Ed25519-signed' },
      { label: 'qa360 verify', detail: 'by a third party, offline' },
    ],
    architectureNote:
      'Node.js CLI organised as a pnpm monorepo (cli, core, packages). The public key is all you need to verify a proof.',
    quality: [
      {
        title: 'Tests',
        items: [
          '235 Vitest files, including 170 for the core and 43 for the CLI',
          '17 Playwright specs: proof verification in Chromium, Firefox and WebKit, including file:// and non-secure contexts',
          'CLI smoke test on every CI run: doctor, version and a signed proof badge',
        ],
      },
      {
        title: 'Security',
        items: [
          'Ed25519 signatures: the public key alone is enough to verify',
          'Built-in secrets management: qa360 secrets add, list, doctor',
          'Package verified by script before any release',
        ],
      },
    ],
    tests: {
      unit: '235 Vitest files, including 170 for the core and 43 for the CLI',
      e2e: '17 specs, in Chromium, Firefox and WebKit',
      focus: 'Zero network requests, CSP, XSS, keyboard-only flow, file:// and non-secure context',
      ci: 'Node version matrix, coverage, CLI smoke test',
    },
    excerpt: { ...excerptCode.qa360, caption: 'Excerpt: no sealed signature or key may leave in a request. The network trap is a custom Playwright fixture, active on every test.' },
    pipeline: {
      title: 'CI pipeline (GitHub Actions)',
      steps: [
        { label: 'Install', detail: 'pnpm, frozen lockfile' },
        { label: 'Build' },
        { label: 'Type-check' },
        { label: 'Tests + coverage', detail: 'Node version matrix' },
        { label: 'CLI smoke test' },
        { label: 'Verification', detail: '3 browsers' },
        { label: 'Release', detail: 'verified package, then npm' },
      ],
    },
    terminal: [
      '$ qa360 run -- npx playwright test',
      '🧪 Suite',
      '   command: npx playwright test',
      '   tool:    playwright 1.57.0 (package.json)',
      '   sealed:  2 passed · 1 skipped · 0 failed — 3 tests sealed (playwright-json)',
    ],
    video: {
      src: '/projects/qa360/video-en.mp4',
      poster: '/projects/qa360/video-en.webp',
      width: 1920,
      height: 1080,
      seconds: 37,
      description:
        "Silent video, 37 seconds. It opens on a green CI, “42 passed”: but which tests ran? In a terminal, QA360 runs a small Playwright suite in which one test fails, then seals the list of tests into an Ed25519-signed proof. The failing test is deleted: the suite goes green again, but qa360 diff compares the two proofs and names the missing test, noting that it was failing. Finally, in QA360's verification page, opened offline, a proof whose verdict was rewritten from “fail” to “pass” is rejected as soon as it is dropped in, because its signature no longer matches. End screen: QA360, test results a third party can verify.",
    },
    media: [],
    nextSteps: [
      'Re-enable linting in CI, paused while the ESLint configuration is fixed',
      'Publish v3.0.0 to npm: the public package is still at 2.3.3',
      'Make the repository public',
    ],
  },
  senbimo: {
    slug: 'senbimo',
    story: storiesEn.senbimo,
    flow: flowsEn.senbimo,
    name: 'SenBimo',
    pitch: 'A Senegalese housing platform: short-term rentals and long-term property management in one product.',
    badge: { label: 'In production', tone: 'pass' },
    proof: '217 Vitest files, 42 pgTAP files and 20 Playwright E2E journeys, run on every PR.',
    stack: ['Next.js 16', 'TypeScript', 'Supabase Postgres', 'Vercel', 'Playwright'],
    period: 'Since August 2026',
    role: 'Founder: product, development, QA and operations',
    repo: { visibility: 'private', license: 'Proprietary license' },
    links: [{ label: 'senbimo.com', href: 'https://senbimo.com' }],
    problem:
      'Booking a stay or handing over a property for management takes trust: protected contact details, traceable payments, signed documents. SenBimo brings travellers, hosts, owners and tenants into a single journey, from booking to lease.',
    features: [
      'Short-term rentals: search, quote, booking by code, check-in, reviews and disputes',
      'Passwordless customer area, with a code sent by email',
      'Host area: listings, photos and video, iCal calendar synced every 30 minutes',
      'In-app messaging that masks contact details and blocks scam attempts',
      'Property management: mandate, application, generated lease signed online through the Ytosign API, deposit, payouts',
      'Back office: settings and flags without redeploying, monitoring cockpit, two-factor authentication for the team',
    ],
    architecture: [
      { label: 'Browser' },
      { label: 'Next.js 16', detail: 'Vercel, Paris' },
      { label: 'API', detail: 'service role' },
      { label: 'Postgres', detail: 'Supabase, RLS locked' },
    ],
    architectureNote:
      'A monolith split into business modules. Only the API talks to the database; status changes go through SQL engines, and the events, ledger_entries and audit_log tables are append-only.',
    quality: [
      {
        title: 'Tests',
        items: [
          '217 Vitest files, including 52 integration tests against a real database',
          '42 pgTAP files: schema, transitions, immutability, RLS, scheduled jobs',
          '20 Playwright E2E journeys, with and without JavaScript, on a 360 px mobile screen and by keyboard',
          'A fake Ytosign service to test the e-signature integration',
        ],
      },
      {
        title: 'Observability',
        items: [
          '/api/health checks the configuration → PostgREST → settings chain',
          'Hourly health check that alerts the team, with a pg_cron fallback',
          'Event log and monitoring cockpit',
        ],
      },
      {
        title: 'Security',
        items: [
          'HSTS, X-Frame-Options DENY, strict CSP on leases and guarantee deeds',
          'Rate limiting, captcha, two-factor authentication, one-time codes',
          'Authenticated scheduled jobs, signed webhooks',
        ],
      },
    ],
    tests: {
      unit: '217 Vitest files, including 52 integration tests against a real database, and 42 pgTAP files',
      e2e: '20 journeys, with and without JavaScript, on a 360 px mobile screen and by keyboard',
      focus: 'Schema, transitions, immutability and RLS checked in SQL (pgTAP), fake Ytosign service, proof screenshots',
      ci: 'On every PR: Supabase stack, migrations and seed replayed, E2E against next start',
    },
    excerpt: { ...excerptCode.senbimo, caption: 'Excerpt from a journey: by keyboard, Tab reaches the Search button and Enter runs the search without reloading the page.' },
    pipeline: {
      title: 'CI pipeline (GitHub Actions, on every PR)',
      steps: [
        { label: 'Lint' },
        { label: 'Typecheck' },
        { label: 'Database reset', detail: 'pinned Supabase CLI' },
        { label: 'pgTAP' },
        { label: 'Vitest' },
        { label: 'Build' },
        { label: 'E2E', detail: 'on next start' },
        { label: 'Deploy', detail: 'senbimo.com, from main' },
      ],
    },
    video: {
      src: '/projects/senbimo/video-en.mp4',
      poster: '/projects/senbimo/video-en.webp',
      width: 1920,
      height: 1080,
      seconds: 39,
      description:
        "Silent video, 39 seconds. It opens on a message, “Send me a deposit via Wave and I'll hold the dates”: the first step of a scam. On SenBimo, a traveller writes to a host from her phone and gives her number: on screen, it stays hidden until a booking is confirmed. The host asks for a deposit via Wave: the message is not sent, and the screen explains that the stay is paid on arrival. In a terminal, the messaging end-to-end journey, replayed by CI on every pull request, checks these promises without JavaScript, including the original text kept in the database for disputes: 32 checks out of 32. End screen: SenBimo, senbimo.com, book a stay in Senegal with confidence. The SenBimo interface is in French.",
    },
    media: [
      {
        src: '/projects/senbimo/video-poster.webp',
        alt: 'Watch the SenBimo introduction video (30 s)',
        caption: 'Introduction video (30 s), hosted on senbimo.com',
        width: 1294,
        height: 720,
        href: 'https://senbimo.com/videos/senbimo-30s.mp4',
      },
      {
        src: '/projects/senbimo/cockpit.png',
        alt: 'SenBimo team cockpit: the list of actions to handle',
        caption: 'Monitoring cockpit, captured by an E2E journey',
        width: 1280,
        height: 860,
      },
      {
        src: '/projects/senbimo/annonce-photos.png',
        alt: "SenBimo host area: managing a listing's photos",
        caption: 'Host area, captured by an E2E journey',
        width: 1280,
        height: 805,
      },
    ],
    nextSteps: ['Public launch, planned for December 2026', 'Add application error tracking on top of the health checks'],
  },
  ytosign: {
    slug: 'ytosign',
    story: storiesEn.ytosign,
    flow: flowsEn.ytosign,
    name: 'Ytosign',
    pitch: 'Online e-signature service: signers need neither an account nor an app, just a link and a code sent by email.',
    badge: { label: 'Proprietary license', tone: 'info' },
    proof: 'Multi-arch Docker image started and checked (/healthz) in CI before every release.',
    stack: ['Next.js 16', 'PostgreSQL 18', 'Drizzle ORM', 'Docker', 'Playwright'],
    period: 'Since October 2026',
    role: 'Founder: design, development, testing and production release',
    repo: { visibility: 'private', license: 'Proprietary license' },
    links: [{ label: 'ytosign.com', href: 'https://ytosign.com' }],
    problem:
      'Online signature services often require signers to create an account, and senders to pay a subscription. On Ytosign, a link and a code sent by email are enough, and every signed document comes with an evidence file anyone can verify. Target level: simple electronic signature with an evidence file.',
    features: [
      'Sequential or parallel signing workflows: signers, approvers, people in copy; reminders, cancellation, reasoned refusal',
      'Field placement on the PDF, by mouse or keyboard, rotated pages included',
      'Mobile-first signing: draw or type, one-time code valid for 10 minutes, 5 attempts',
      'Append-only audit log, SHA-256 hash-chained and protected by PostgreSQL triggers',
      'Evidence certificate with a QR code, PKCS#7 seal and public PDF verification',
      'REST API described in OpenAPI 3.1, HMAC-signed webhooks, white label, FR and EN interface',
    ],
    architecture: [
      { label: 'Signer', detail: 'link + code' },
      { label: 'Next.js 16', detail: 'single Node process' },
      { label: 'PostgreSQL 18' },
      { label: 'Disk', detail: 'documents, seal' },
    ],
    architectureNote:
      'A single Node process, one PostgreSQL database and files on disk. The business logic lives in src/server (signing ceremony, audit, PDF, API, webhooks); webhook delivery starts with the application.',
    quality: [
      {
        title: 'Tests',
        items: [
          'Vitest against a real PostgreSQL (32 files), each in its own throwaway database',
          'The API contract, the OpenAPI file and the API guide are checked by the tests',
          '10 Playwright specs using the Page Object Model, on desktop Chrome and Pixel 7',
        ],
      },
      {
        title: 'Security',
        items: [
          'Threat model published in SECURITY.md, with a private disclosure process',
          'scrypt password hashing, 256-bit tokens stored hashed, CSRF protection',
          'Image runs as non-root, sensitive files in 0600, no CORS',
        ],
      },
      {
        title: 'Observability',
        items: [
          '/healthz returns 200 or 503 depending on configuration and database',
          'External monitoring and alerting provided by kalmqa-lab',
        ],
      },
    ],
    tests: {
      unit: '32 Vitest files against a real PostgreSQL, one throwaway database per file',
      e2e: '10 Page Object Model specs, on desktop Chrome and Pixel 7',
      focus: 'API contract and OpenAPI, webhooks, sealed PDF verified end to end',
      ci: 'Docker image started and checked (/healthz, non-root) before release',
    },
    excerpt: { ...excerptCode.ytosign, caption: "Excerpt: signer, then approver, then copy, up to a sealed and verified PDF, without the signer's email showing. Dedicated Page Objects and fixtures." },
    pipeline: {
      title: 'CI pipeline (GitHub Actions)',
      steps: [
        { label: 'Typecheck + ESLint' },
        { label: 'Vitest', detail: 'PostgreSQL service' },
        { label: 'Playwright' },
        { label: 'Docker image', detail: 'amd64 and arm64' },
        { label: 'Empty-start check', detail: '/healthz, non-root' },
        { label: 'Release', detail: 'ghcr.io, by digest' },
      ],
    },
    video: {
      src: '/projects/ytosign/video-en.mp4',
      poster: '/projects/ytosign/video-en.webp',
      width: 1920,
      height: 1080,
      seconds: 36,
      description:
        'Silent video, 36 seconds. A request is prepared on a computer, then signed on a phone with a code received by email. The document is then checked online: intact, it is recognised; with a single byte changed, it is rejected.',
    },
    media: [
      {
        src: '/projects/ytosign/accueil.png',
        alt: 'ytosign.com home page',
        caption: 'ytosign.com, in production',
        width: 1280,
        height: 345,
      },
    ],
    nextSteps: [
      'Tag a first version (0.1.0 was released without a tag)',
      'Add a code coverage threshold in CI',
      'Test on Firefox and Safari too, then in CI',
    ],
  },
  'kalmqa-lab': {
    slug: 'kalmqa-lab',
    story: storiesEn['kalmqa-lab'],
    flow: flowsEn['kalmqa-lab'],
    name: 'kalmqa-lab',
    pitch:
      'An infrastructure-as-code lab that deploys, monitors, backs up and stress-tests a real production application: Ytosign.',
    badge: { label: 'IaC lab · public repository', tone: 'pass' },
    proof:
      'On every push, CI starts the whole stack and runs 3 Playwright scenarios (7 tests) against it, including a real database outage.',
    stack: ['Terraform', 'GCP', 'Docker Compose', 'Prometheus', 'Grafana', 'Playwright'],
    period: 'Since November 2026',
    role: 'Design, provisioning, monitoring, testing and operations',
    repo: { visibility: 'public', license: 'MIT license', url: 'https://github.com/xyqotech/kalmqa-lab' },
    links: [
      { label: 'Code on GitHub', href: 'https://github.com/xyqotech/kalmqa-lab' },
      { label: 'ytosign.com, the monitored application', href: 'https://ytosign.com' },
    ],
    problem:
      'Deploying an application is not enough: you need to know it is down before users do, be able to restore it, and check on every change that everything still works together. kalmqa-lab makes all of that reproducible, and supports KalmQA, a free training on test automation and DevOps.',
    features: [
      'Terraform on GCP: dedicated VPC network, firewall limited to ports 80 and 443, SSH through IAP, static IP, e2-small VM in Belgium',
      'Ytosign as its CI publishes it: an image pinned by its sha- tag, the same locally and in production, for amd64 and arm64',
      'Caddy with automatic HTTPS: only the proxy is exposed, Grafana and Prometheus go through an SSH tunnel',
      '10 alert rules on metrics collected every 15 seconds: site down or slow, database down or saturated, disk, memory, late backup',
      'Alertmanager sends an email when an alert fires, and another when it resolves; Google also visits the site from outside every 5 minutes',
      'Nightly backup of the database and documents to a bucket where the server can write but neither read nor delete; 30-day retention and a restore drill script',
      'Deployment through an ordered script: preview, backup, update, monitoring check, then smoke tests from outside',
      'The same script launched from GitHub, with a button then an approval: GitHub reaches the server with no stored key, through a federated identity limited to this repository, main and the production environment',
    ],
    architecture: [
      { label: 'Internet' },
      { label: 'Caddy', detail: 'HTTPS' },
      { label: 'Ytosign + PostgreSQL', detail: 'Docker Compose' },
      { label: 'Prometheus', detail: 'Alertmanager, Grafana' },
      { label: 'Bucket', detail: 'nightly backup' },
    ],
    architectureNote:
      "A single VM hosts the Compose stack. As in a company, the repository only holds the infrastructure: the application comes in as its published image, pinned by a sha- tag. Deploying means changing that tag in a commit, then launching the “Deploy” workflow and approving it. Every tool version is pinned.",
    quality: [
      {
        title: 'Stack tests, in CI',
        items: [
          '3 Playwright scenarios (7 tests) run on every push against the started stack: health, API, monitoring',
          'A document sent through the API is signed, sealed, and its proof reads back',
          'The database stopped for real: /healthz, the probe and the alert must all see it, then everything recovers without restarting Ytosign',
          'The deployment smoke tests, replayed on the same stack: they are themselves put to the test on every push',
        ],
      },
      {
        title: 'Static checks, in CI',
        items: [
          'Terraform: formatting, locked providers, validate',
          'ShellCheck on every script, promtool on the configuration and rules, docker compose config on both stacks',
          'Actions pinned by commit hash, read-only token, throwaway passwords',
        ],
      },
      {
        title: 'Validated in production',
        items: [
          'Application stopped: the probe fails at 12 seconds, the alert fires at 79 seconds',
          'Real signature: PDF fingerprint verified, 16 chained log events',
          'Nightly backup succeeded, restore tried in a throwaway database, test alert emails received',
          'Deployment from GitHub: a dry run, then a real deployment, smoke tests and monitoring checked',
        ],
      },
      {
        title: 'Rehearsed on a throwaway stack',
        items: [
          'The deployment script, before its first run in production',
          'Rolling back to the previous version, across three Ytosign versions and in both directions: data intact',
        ],
      },
      {
        title: 'Security',
        items: [
          'No secret in the repository: only .example files',
          'From the Internet, only ports 80 and 443 answer',
          'Least privilege: the server can only drop off its backups, and the monitoring account cannot read the data',
          'Deployment with no stored key: GitHub only gets in from main and the production environment, after approval',
        ],
      },
    ],
    tests: {
      unit: 'None: static checks instead (Terraform, ShellCheck, promtool, Compose)',
      e2e: '3 scenarios (7 tests) on the stack started in CI',
      focus: 'Database outage injected: application, probe and alert must all see it; signature through the API, end to end',
      ci: 'On every push: static checks, then the stack started and put to the test; deployment on a button and an approval',
    },
    excerpt: {
      ...excerptCode.kalmqa,
      caption:
        'Excerpt from the outage scenario: in CI, the database is stopped for real, and every link must see it, from the application to the alert.',
    },
    pipeline: {
      title: 'CI pipeline (GitHub Actions, on every push), then deployment on approval',
      steps: [
        { label: 'Static checks', detail: 'Terraform, ShellCheck, promtool' },
        { label: 'Stack started', detail: "Ytosign's published image" },
        { label: 'Playwright scenarios', detail: 'including a database outage, then the smoke tests' },
        { label: '"Deploy" workflow', detail: 'a button, then an approval' },
        { label: 'Ordered deployment', detail: 'backup, preview, update' },
        { label: 'Check', detail: 'monitoring and smoke tests' },
      ],
    },
    video: {
      src: '/projects/kalmqa-lab/video-en.mp4',
      poster: '/projects/kalmqa-lab/video-en.webp',
      width: 1920,
      height: 1080,
      seconds: 39,
      description:
        'Silent video, 39 seconds. On a throwaway copy of the stack, the database is stopped: the monitoring dashboard turns red and the alerts fire. Once the database is restarted, the service is restored and the alerts clear. The CI replays the same outage scenario on every push.',
      note: 'Real footage, sped up: the counter shows the real time.',
    },
    media: [],
    nextSteps: [
      "Add the proxy's access log",
      'Rehearse a full restore on a fresh server',
    ],
  },
  'agents-playwright': {
    slug: 'agents-playwright',
    story: storiesEn['agents-playwright'],
    flow: flowsEn['agents-playwright'],
    name: 'AI agents under guardrails',
    pitch:
      'Three AI agents plan, write and heal Playwright tests on Ytosign, through to CI: closed scope, tests proven by planted faults, merging left to a person.',
    badge: { label: 'Real case · recorded journey', tone: 'info' },
    proof:
      "7 faults planted one at a time in the code: none gets through. In CI, the agents' branch passes with its 79 tests; a control branch, one line out of scope, is refused.",
    stack: ['Playwright 1.64', 'TypeScript', 'GitHub Actions', 'Bash', 'Claude'],
    period: 'December 2026',
    role: 'Framing, guardrails, decisions and review; execution is entrusted to AI agents',
    repo: { visibility: 'private', license: 'Private Ytosign repository' },
    links: [{ label: 'The Ytosign case study', href: '/en/projects/ytosign' }],
    problem:
      'An AI agent writes a test in a few minutes. The hard part lies elsewhere: knowing whether that test checks anything, and being sure the agent changed nothing else to make it pass. This case answers with proof, on a real suite: the Ytosign one. The subject: the one-time code of the signature, valid for 10 minutes and 5 attempts.',
    features: [
      'A closed scope: a test agent writes only in the plans and in the tests. A script checks it, locally and in CI',
      'A Playwright reporter that fails the suite as soon as a test is skipped, put off or expected to fail',
      'The plan, generate, heal loop that ships with Playwright 1.64, driven from the command line by three agents, one per role, with nothing more to install',
      'A test plan read by a person before any test: 7 scenarios proposed, 4 kept, one per rule',
      'A proof tool that plants one fault at a time in the code, replays the tests, then restores the code',
      'An independent cross-check after each agent: types, lint, full suite and repository fingerprint, without taking its report at its word',
      "A timestamped log and the browser videos of each agent's run",
    ],
    architecture: [
      { label: 'Guardrails', detail: 'scope, active tests' },
      { label: 'Planner', detail: 'explores, proposes' },
      { label: 'Review', detail: 'a person chooses' },
      { label: 'Generator', detail: 'writes the tests' },
      { label: 'Proof', detail: 'planted faults' },
      { label: 'Healer', detail: 'fixes or flags' },
      { label: 'CI', detail: 'scope and tests' },
    ],
    architectureNote:
      'The agents work on a local, disposable Ytosign instance, with fictional data, and write in two folders only: the plans and the tests. Their work goes to an agents/* branch, which CI checks like any other and whose scope it checks on top. Merging is then decided by a person.',
    quality: [
      {
        title: 'Guardrails, put to the test before the first agent',
        items: [
          'Scope check: 8 cases, 6 deliberate deviations refused, 2 changes allowed',
          'Four ways to silence a test: the suite fails and names all four',
          'Repository fingerprint taken before and after each agent: no file out of scope',
        ],
      },
      {
        title: 'What the agents handed back',
        items: [
          'Planner: 30 minutes in a real browser, 7 scenarios proposed and 13 findings',
          'Generator: 4 Page Object Model tests; the suite goes from 71 to 79 tests, on desktop Chrome and Pixel 7',
          'Healer: the renamed button is fixed, the unannounced regression is flagged, 2 tests left red',
        ],
      },
      {
        title: 'Proof by planted faults',
        items: [
          '7 faults planted one at a time, the code restored after each',
          "5 caught by the agent's tests, 1 by the server tests, 1 by the type-check",
          'Each of the 4 tests failed for its own rule: no fault gets through',
        ],
      },
      {
        title: 'In CI (GitHub Actions)',
        items: [
          "Agents' branch: scope respected, 799 server tests and 79 browser tests green",
          'Control branch, one comment line in the product code: refused in 4 seconds, the file is named',
          'All the tests of the control branch pass: only the guardrail stops it',
        ],
      },
    ],
    measuredOn: 'Figures measured on 2026-12-04',
    tests: {
      unit: "None written by the agents: Ytosign's 799 server tests remain the second safety net",
      e2e: '4 tests written by an agent, in a suite of 79, on desktop Chrome and Pixel 7',
      focus: '7 faults planted one at a time in the code: none gets through',
      ci: "Scope check: an agent's branch changes only the plans and the tests",
    },
    excerpt: {
      ...excerptCode.agents,
      caption:
        'Excerpt from the first of the 4 tests written by the generator: at the fifth wrong code, the code locks, and even the right code is then refused. Cuts are marked "// …".',
    },
    pipeline: {
      title: 'CI pipeline (GitHub Actions)',
      steps: [
        { label: 'Scope check', detail: 'agents/* branches' },
        { label: 'Typecheck + ESLint' },
        { label: 'Vitest', detail: '799 server tests' },
        { label: 'Playwright', detail: '79 tests, none switched off' },
        { label: 'Docker image', detail: 'amd64 and arm64' },
        { label: 'Merge', detail: 'decided by a person' },
      ],
    },
    terminal: [
      '$ scripts/check-agent-scope.sh "origin/$BASE_REF"',
      'Changed outside specs/ and e2e/, where a test agent may not write:',
      '  src/server/ceremony.ts',
      'Process completed with exit code 1.',
    ],
    media: [],
    nextSteps: [
      'Make the scope check mandatory, through protection of the main branch',
      'Add the lint rules specific to tests: no fixed waits, no networkidle',
      'Extend the loop to other Ytosign journeys, one reviewed plan at a time',
    ],
  },
  'contract-reader': {
    slug: 'contract-reader',
    story: storiesEn['contract-reader'],
    flow: flowsEn['contract-reader'],
    name: 'Contract Reader',
    pitch:
      'AI analysis of PDF contracts: parties, obligations, financials, risks and GDPR compliance, delivered as a "Board-Ready" report.',
    badge: { label: 'Prototype · demo paused', tone: 'warn' },
    proof: 'PDF contract → GPT-4o-mini analysis → server-generated PDF report.',
    stack: ['Next.js 16', 'FastAPI', 'OpenAI', 'reportlab', 'Render'],
    period: '2025',
    role: 'Design and development, front end and back end',
    repo: { visibility: 'private', license: "Private back end, front end in this site's public repository" },
    links: [],
    problem:
      'Reading a contract to extract what matters takes time and expertise. Contract Reader produces a structured summary in seconds, ready to present to a board.',
    features: [
      'Drag-and-drop upload, Safari and iOS compatible, with step-by-step progress',
      'Text extraction (PyPDF2) and structured analysis by GPT-4o-mini against a dedicated schema',
      'Summary: purpose, parties, obligations on both sides, financial clauses, risks, GDPR',
      'Server-generated PDF report (reportlab), with an in-browser fallback (jsPDF)',
      'No database: the analysis is computed on demand',
    ],
    architecture: [
      { label: 'Browser' },
      { label: 'Next.js 16', detail: 'Vercel' },
      { label: 'FastAPI', detail: 'Render' },
      { label: 'OpenAI', detail: 'gpt-4o-mini' },
    ],
    architectureNote:
      'The front end sends the PDF to the API; the back end extracts the text, queries the model, then returns a JSON summary and the address of the PDF report.',
    quality: [
      {
        title: 'What exists',
        items: [
          'Manual integration scripts against /health and the analysis endpoint',
          'Git history purged of secrets (BFG) and a hardened .gitignore',
          'API restricted to PDF files',
        ],
      },
      {
        title: 'What is missing',
        items: ['No automated tests and no CI', 'The hosted back end is suspended today: the demo is paused'],
      },
    ],
    tests: {
      unit: 'None',
      e2e: 'None',
      focus: 'Verification scripts run by hand',
      ci: 'None',
    },
    pipeline: {
      title: 'Delivery',
      steps: [
        { label: 'GitHub push' },
        { label: 'Vercel', detail: 'front end' },
        { label: 'Render', detail: 'back end, /health check' },
      ],
    },
    media: [
      {
        src: '/projects/contract-reader/interface.jpg',
        alt: 'Contract Reader interface with the "demo temporarily unavailable" banner',
        caption: 'The upload interface, demo paused',
        width: 1280,
        height: 800,
      },
    ],
    nextSteps: [
      'Restart the back end and fix the sample contract',
      'Add API tests and E2E journeys, then a CI',
      'Remove the "demo paused" banner',
    ],
  },
};
