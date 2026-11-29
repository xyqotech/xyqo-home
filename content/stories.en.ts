import type { ProjectSlug, ProjectStory } from './types';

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
      },
      {
        icon: 'verify',
        title: 'The recipient verifies',
        text: 'Offline, on a machine that has never seen the project: if a single byte changed, verification fails.',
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
      },
      {
        icon: 'contract',
        title: 'They sign the mandate',
        text: 'With a one-time code, after reading the whole document.',
      },
      {
        icon: 'users',
        title: 'Candidates apply',
        text: 'The property is published. Each application is scored, and the owner picks the tenant.',
      },
      {
        icon: 'seal',
        title: 'The lease is signed online',
        text: 'Ytosign collects the signatures; SenBimo downloads the sealed PDF, checks its fingerprint and marks the lease as signed.',
      },
      {
        icon: 'wallet',
        title: 'Deposit, rents and payouts tracked',
        text: 'Every movement goes into an accounting journal that can be neither edited nor erased.',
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
      'Companies, small businesses and individuals who get documents signed and want to keep them on their own server.',
    before:
      'Online signature services require an account, a subscription and hosting your documents with a third party.',
    after:
      'Ytosign installs on your own server as one Docker image. The signer gets a link and a code by email, signs on their phone, and everyone receives a sealed PDF that anyone can verify.',
    context:
      'SenBimo uses it to get its leases signed, and kalmqa-lab deploys and monitors it in production at ytosign.com.',
    steps: [
      {
        icon: 'upload',
        title: 'Prepare the request',
        text: 'Upload the PDF and add the recipients: signers, approvers or people in copy, one after another or in parallel.',
      },
      {
        icon: 'fields',
        title: 'Place the fields',
        text: 'Put the signature boxes on the document, with the mouse or the keyboard.',
      },
      {
        icon: 'mail',
        title: 'The signer gets a link',
        text: 'They open their personal link and confirm their email with a 6-digit code: valid for 10 minutes, 5 attempts at most.',
      },
      {
        icon: 'phone',
        title: 'They sign on their phone',
        text: 'They tick the consent box, then draw or type their signature. They can also decline, giving a reason.',
      },
      {
        icon: 'seal',
        title: 'Everyone gets the sealed PDF',
        text: 'With an evidence certificate and a QR code. Anyone can then verify the document online, without it being stored.',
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
        term: 'Self-hosted',
        definition: 'Installed on your own server rather than with a provider: your documents stay with you.',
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
