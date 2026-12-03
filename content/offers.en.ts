import type { OfferPage, OfferSlug } from './types';

/**
 * Offer pages, in English. The title, pitch and list of deliverables come from the home page card
 * (content/home.en.ts); this file holds the page detail. Proof only quotes facts the site already publishes.
 * Offers without a page have no entry: their card stays without a link.
 */
export const offersEn: Partial<Record<OfferSlug, OfferPage>> = {
  'quality-audit': {
    audience: 'An engineering or product leadership team that wants more reliable releases, and to know where to start.',
    format: 'As an engagement, on site or remote, with read access to your code and your CI.',
    before:
      'Tests exist and CI is often green, yet incidents still reach production. Nobody can say where the real risks are, or where to start.',
    after:
      'A map of risks and existing tests, an action plan sorted by priority, and a team that knows why each piece of work comes before the next.',
    steps: [
      {
        icon: 'target',
        title: 'Frame',
        text: 'A first conversation with the team and decision-makers: your goals, your critical journeys, your delivery constraints. I get read access to the code, the CI and incident tracking.',
      },
      {
        icon: 'scan',
        title: 'Analyse',
        text: 'I read your tests, your CI and your production incidents: what is covered, what is not, what fails at random, what slows releases down.',
      },
      {
        icon: 'map',
        title: 'Map',
        text: 'Each business journey gets a risk level, based on its impact, the tests that protect it and past incidents.',
      },
      {
        icon: 'presentation',
        title: 'Debrief',
        text: 'I present the risk map and the action plan to the team, then to decision-makers: each piece of work has a priority, a reason and a suggested owner.',
      },
    ],
    deliverables: [
      {
        title: 'Map of risks and existing tests',
        text: 'One table per business journey: impact, the tests that cover it, past incidents and the risk level. It reads in a few minutes, and the team keeps it.',
      },
      {
        title: 'Prioritised action plan',
        text: 'The work sorted into “now”, “next” and “later”, each item with its reason and a suggested owner.',
      },
      {
        title: 'Debrief for the team and decision-makers',
        text: 'One session for the team, another for decision-makers: the same facts, told at two levels of detail.',
      },
    ],
    tools: ['Playwright', 'Cypress', 'Selenium', 'k6', 'Grafana', 'GitHub Actions'],
    proof: [
      {
        title: 'France Télévisions',
        text: 'Quality governance for a multichannel OTT platform, Cypress and Playwright suites in CI/CD: −40% post-release regressions (2023–2025).',
        href: '#missions',
      },
      {
        title: 'Kering',
        text: 'Automation of the Galassia gateway, on Kafka traffic of 150 million messages a day: −45% MTTR, no critical regression over a 12-month migration (2018–2020).',
        href: '#missions',
      },
      {
        title: 'QA360',
        text: 'My tool to know what a test suite actually ran, and to name a test that disappears from one run to the next.',
        href: '/projects/qa360',
      },
    ],
    prerequisites: [
      'Read access to your code repository, your CI and your incident tracking.',
      'A technical contact on the team.',
      'Time for a debrief with decision-makers.',
    ],
    video: {
      src: '/offers/quality-audit/video-en.mp4',
      poster: '/offers/quality-audit/video-en.webp',
      width: 1920,
      height: 1080,
      seconds: 40,
      description:
        'Silent video, 40 seconds. A CI badge shows 1,247 passing tests, then an alert reports a checkout incident in production. The quality audit runs in four steps: frame, analyse the tests, the CI and production, map the risks, debrief. On screen, a fictional risk map rates the checkout journey as high risk: three incidents in 90 days, no end-to-end test. The action plan then sorts the work by priority, each item with an owner, and is presented to the team and decision-makers. End screen: Quality audit, know where your risks are and where to start.',
    },
  },
  'quality-gates': {
    audience: 'A team that ships often and wants to stop a risky release before it reaches its customers.',
    format: 'As an engagement, on site or remote, with access to your code repository and your CI.',
    before:
      'Merged code goes to production without any automated check, or with tests nobody looks at when they fail. Regressions are found by customers.',
    after:
      'Automated tests on the critical journeys, wired into CI, and thresholds that block a risky release. Every shipped version keeps its evidence, readable by the whole team.',
    steps: [
      {
        icon: 'route',
        title: 'Choose',
        text:
          'With the team and product, I choose the critical journeys to protect first: the ones where a failure costs the most.',
      },
      {
        icon: 'code',
        title: 'Automate',
        text:
          "I write or take over the tests for those journeys, with Playwright or Cypress for the interface and k6 for load, in the team's repository.",
      },
      {
        icon: 'verify',
        title: 'Block',
        text:
          'I wire the tests into CI with thresholds: a failing test or a latency over its limit blocks the deployment, before production.',
      },
      {
        icon: 'seal',
        title: 'Prove',
        text:
          'Every release keeps its evidence: tests passed, measurements, decision. Dashboards make it readable for the team and for decision-makers.',
      },
    ],
    deliverables: [
      {
        title: 'Automated tests wired into CI (Playwright, Cypress, k6)',
        text:
          'The tests for the critical journeys, in your repository and run on every pull request, written so the team can maintain them alone.',
      },
      {
        title: 'Thresholds that block a risky deployment',
        text:
          'Explicit rules in CI: which tests must pass, which performance limits to hold, and who can lift a block.',
      },
      {
        title: 'Dashboards and evidence for every release',
        text: 'For each version: what was tested, the result, the decision. You know what went to production, and why.',
      },
    ],
    tools: ['Playwright', 'Cypress', 'k6', 'Grafana', 'GitHub Actions', 'GitLab CI'],
    proof: [
      {
        title: 'France Télévisions',
        text:
          'Cypress and Playwright suites in CI/CD on a multichannel OTT platform: −40% post-release regressions (2023–2025).',
        href: '#missions',
      },
      {
        title: 'kalmqa-lab',
        text:
          'On every push, CI starts the whole stack and runs 3 Playwright scenarios against it, including a real database outage.',
        href: '/projects/kalmqa-lab',
      },
      {
        title: 'Leetchi',
        text: 'A Cypress framework of more than 1,000 E2E tests, with a k6 and Grafana stack (2022–2023).',
        href: '#missions',
      },
    ],
    prerequisites: [
      'Access to your code repository and your CI configuration.',
      'A test environment where the critical journeys can run.',
      'A technical contact on the team.',
    ],
    video: {
      src: '/offers/quality-gates/video-en.mp4',
      poster: '/offers/quality-gates/video-en.webp',
      width: 1920,
      height: 1080,
      seconds: 40,
      description:
        'Silent video, 40 seconds. A badge shows code merged into the main branch, then an alert says it was deployed without a single check. Quality gates are set up in four steps: choose the critical journeys, automate the tests with Playwright, Cypress and k6, block with thresholds in CI, prove every release. On screen, a fictional pipeline: the build and unit tests pass, an end-to-end test fails on a promo code, and the production release stays locked. The release log then shows the blocked version, followed by its fix, shipped with evidence the whole team can read. End screen: Quality gates in CI, block risky releases, with evidence.',
    },
  },
  'ai-guardrails': {
    audience:
      'A team that already codes with AI assistants or agents, and wants to stay in control of what reaches production.',
    format: 'As an engagement, alongside your team, on site or remote.',
    before:
      'Agents write fast and a lot: pull requests touching dozens of files, skimmed in review. A regression slips through, and nobody knows which change caused it.',
    after:
      'Review rules written for agent code, tests that protect the expected behaviour, and a team that knows how to refuse a merge without evidence.',
    steps: [
      {
        icon: 'eye',
        title: 'Observe',
        text:
          'I observe how the team uses AI today: the tools, the tasks given to agents, how reviews happen, what breaks.',
      },
      {
        icon: 'rules',
        title: 'Write',
        text:
          'With the team, I write the review rules for agent-written code: a test for every behaviour, a scope that holds, a human review on sensitive journeys.',
      },
      {
        icon: 'verify',
        title: 'Protect',
        text:
          'The expected behaviours become tests, run in CI. A pull request that breaks a test, or goes beyond its scope, does not merge.',
      },
      {
        icon: 'users',
        title: 'Coach',
        text: 'I coach the team on the Proof First method, in code review and pairing, until the rules are its own.',
      },
    ],
    deliverables: [
      {
        title: 'Review rules for code written by agents',
        text:
          'A short list, versioned with the code and enforced in CI: what an agent pull request must prove before it merges.',
      },
      {
        title: 'Tests that protect the expected behaviour',
        text:
          'Tests written from the acceptance criteria, before the code, that catch a regression introduced by an agent.',
      },
      {
        title: 'Coaching the team on the method',
        text:
          'Reviews and pairing sessions on your real pull requests, so the team stays in control without slowing down.',
      },
    ],
    tools: ['Playwright', 'Vitest', 'GitHub Actions', 'QA360'],
    proof: [
      {
        title: 'The Proof First method',
        text:
          'Six steps, always the same, from the business need to the evidence, including what happens when an AI agent gets it wrong.',
        href: '#method',
      },
      {
        title: 'SenBimo',
        text: '217 Vitest files, 42 pgTAP files and 20 Playwright E2E journeys, run on every PR.',
        href: '/projects/senbimo',
      },
      {
        title: 'QA360',
        text: 'Test evidence signed with Ed25519, verifiable offline by a third party.',
        href: '/projects/qa360',
      },
    ],
    prerequisites: [
      'Access to your code repository and your CI.',
      'The AI tools the team already uses, or plans to use.',
      'Weekly code review time with the team.',
    ],
    video: {
      src: '/offers/ai-guardrails/video-en.mp4',
      poster: '/offers/ai-guardrails/video-en.webp',
      width: 1920,
      height: 1080,
      seconds: 40,
      description:
        "Silent video, 40 seconds. A badge shows an AI agent that changed 14 files in 3 minutes, then an alert shows a rushed review: “looks good to me”. Guardrails are set up in four steps: observe how AI is used, write the review rules, protect with tests, coach the team. On screen, a fictional pull request written by an agent: two review rules pass, the third fails with three files out of scope, the human review of the checkout is still pending, and the merge is blocked. In the tests tab, a red test catches a VAT error on the cart total, then turns green again after the agent's fix: checked before review, before production. End screen: Guardrails for coding with AI, AI speeds up, tests protect production.",
    },
  },
  'lead-qa': {
    audience:
      'A company whose teams each test their own way, and that wants a shared quality strategy, tracked over time.',
    format: 'As a contractor or an employee, within your team, on site or remote.',
    before:
      'Each team tests its own way: manual tests here, dozens of flaky tests there. Nobody owns overall quality, and the indicators cannot be compared.',
    after:
      'A shared test strategy, teams trained to apply it, and indicators reviewed every month that show what is improving.',
    steps: [
      {
        icon: 'chat',
        title: 'Listen',
        text:
          'I listen to the teams, product and leadership: how each one tests, what breaks, what slows releases down.',
      },
      {
        icon: 'compass',
        title: 'Define',
        text:
          'I define the test strategy with the teams: what to test at which level, the critical journeys, the shared rules and the governance.',
      },
      {
        icon: 'graduation',
        title: 'Upskill',
        text: 'I train and coach the teams on their own code: workshops, pairing, test reviews.',
      },
      {
        icon: 'chart',
        title: 'Track',
        text:
          'I track a few indicators over time, such as flaky tests, CI duration or critical journey coverage, and review them every month with the team.',
      },
    ],
    deliverables: [
      {
        title: 'Test strategy and quality governance',
        text:
          'A short, living document: the test levels, the critical journeys, the shared rules, and who decides what, up to Go/No-Go committees.',
      },
      {
        title: 'Upskilling the teams',
        text: "Workshops and coaching on the teams' code, so each one applies the strategy without depending on me.",
      },
      {
        title: 'Quality indicators tracked over time',
        text:
          'A shared dashboard and a monthly review with the team: you see what is improving, and what is left to do.',
      },
    ],
    tools: ['Playwright', 'Cypress', 'Cucumber', 'Xray', 'Jira', 'Grafana'],
    proof: [
      {
        title: 'Sonepar',
        text: 'Trained and coached 4 squads on BDD practices, with quality dashboards covering 300+ metrics.',
        href: '#career',
      },
      {
        title: 'France Télévisions',
        text: 'QA Lead: quality governance for a multichannel OTT platform, −40% post-release regressions (2023–2025).',
        href: '#missions',
      },
      {
        title: 'Kering',
        text: 'Lead QA Middleware: −45% MTTR, no critical regression over a 12-month migration (2018–2020).',
        href: '#missions',
      },
    ],
    prerequisites: [
      'A sponsor in leadership who carries the strategy with me.',
      'Time with each team, for workshops and coaching.',
      'Access to the test, CI and incident tracking tools.',
    ],
    terms: 'Duration and rate are tailored: they depend on your specifications, or on the job description for a hire.',
    video: {
      src: '/offers/lead-qa/video-en.mp4',
      poster: '/offers/lead-qa/video-en.webp',
      width: 1920,
      height: 1080,
      seconds: 40,
      description:
        'Silent video, 40 seconds. Two badges show two teams with no shared strategy: one tests checkout by hand, the other drags along 40 flaky tests on the catalogue. The Lead QA role unfolds in four steps: listen to the teams and product, define the test strategy, upskill the teams, track the indicators. On screen, a fictional strategy as a pyramid, shared by both teams: unit tests for every business rule, API tests for every contract between services, and at the top, end-to-end tests for the 20 critical journeys. Three fictional indicators, reviewed monthly with the team, then compare month 1 with month 6: flaky tests drop from 40 to 6, CI duration from 38 to 14 minutes, and critical journeys covered rise from 7 to 18 out of 20. End screen: Lead QA on your team, as a contractor or employee, quality that lasts.',
    },
  },
  'ai-agents-training': {
    audience: 'Development and test teams, in companies or consulting firms, that ship code written with AI agents.',
    format: 'At companies or consulting firms, on site or remote, before or during an engagement.',
    before:
      'Agents open dozens of pull requests per sprint. The team reviews what it can, and cannot prove that what reaches production does what was asked.',
    after:
      'A team that frames the need, writes the tests first, guards the CI and proves every release, then carries on alone.',
    steps: [
      {
        icon: 'compass',
        title: 'Frame',
        text:
          'A workshop on a real need from your product: writing clear acceptance criteria, validated by the business, before handing anything to an agent.',
      },
      {
        icon: 'checklist',
        title: 'Specify',
        text:
          'The criteria become tests, written before the code. The agent then codes against those tests, not against a hunch.',
      },
      {
        icon: 'verify',
        title: 'Guard',
        text:
          "We wire the method's quality gates into your CI: nothing merges unless the contract tests pass, whether the code comes from a human or an agent.",
      },
      {
        icon: 'seal',
        title: 'Prove',
        text:
          'Every release gathers its evidence: criteria, green tests, quality gates passed, human review where it matters.',
      },
    ],
    deliverables: [
      {
        title: 'Hands-on workshops on your code',
        text:
          'Small-group workshops on your repository and your real needs: each participant leaves with code and tests they wrote.',
      },
      {
        title: "The method's guardrails, adapted to your CI",
        text: 'The quality gates and review rules, configured in your CI and documented for the team.',
      },
      {
        title: 'A team that can prove what it ships',
        text: 'By the end, the team produces the evidence for every release on its own, and can explain it.',
      },
    ],
    tools: ['Playwright', 'Vitest', 'GitHub Actions', 'GitLab CI', 'QA360'],
    proof: [
      {
        title: 'The Proof First method',
        text:
          'Frame, specify, guard, prove: the steps worked on in the workshops come from my method, presented on the home page.',
        href: '#method',
      },
      {
        title: 'SenBimo',
        text: '217 Vitest files, 42 pgTAP files and 20 Playwright journeys run on every PR: evidence before the merge.',
        href: '/projects/senbimo',
      },
      {
        title: 'QA360',
        text: 'A tool to prove what a test suite actually ran: signed evidence, verifiable offline by a third party.',
        href: '/projects/qa360',
      },
    ],
    prerequisites: [
      'A real code repository to work on during the workshops.',
      'The AI tools the team uses, with the access they need.',
      'Regular slots when the team is available together.',
    ],
    video: {
      src: '/offers/ai-agents-training/video-en.mp4',
      poster: '/offers/ai-agents-training/video-en.webp',
      width: 1920,
      height: 1080,
      seconds: 40,
      description:
        'Silent video, 40 seconds. A badge counts 38 pull requests written by agents this sprint, then an alert notes that none has release evidence. The Proof First method unfolds in four steps: frame the need and criteria, specify the tests first, guard with quality gates, prove it, with evidence and impact. On screen, a fictional workshop on an online shop repository: three acceptance criteria, two of which already have their test, with the four participants: tests first, then the agent codes. The release v3.2 tab then ticks off its evidence, three criteria and three green tests, quality gates passed, human review of checkout, and gets the “Proven” stamp: the team carries on alone. End screen: Testing and shipping with AI agents, keep control of code written by agents.',
    },
  },
  'playwright-training': {
    audience: 'Manual testers, or a team new to automation, who want to write and maintain their own Playwright tests.',
    format: 'At companies or consulting firms, on site or remote, before or during an engagement.',
    before:
      'Every version goes through a manual test run lasting several days, with hundreds of cases. The testers know the product, but not yet the test code.',
    after:
      'Testers who write Playwright tests in TypeScript, review them in code review and wire them into CI, without depending on an expert.',
    steps: [
      {
        icon: 'demo',
        title: 'Discover',
        text:
          'The first test, written on day one: open a page, click, check. You understand what an automated test checks, and what it does not.',
      },
      {
        icon: 'lab',
        title: 'Practise',
        text:
          'Progressive exercises on kalmqa-lab, a real demo application: accessible selectors, waits, test data, fixtures.',
      },
      {
        icon: 'code',
        title: 'Apply',
        text:
          'The same habits on your application: each person automates cases from their test run, starting with the critical journeys.',
      },
      {
        icon: 'merge',
        title: 'Wire',
        text: 'The tests join your CI, with regular code reviews until the team moves forward alone.',
      },
    ],
    deliverables: [
      {
        title: 'A step-by-step path, from the first test to CI',
        text:
          "A programme cut into short steps, adapted to each person's starting level, with checkable goals at every step.",
      },
      {
        title: 'Exercises on kalmqa-lab, then on your application',
        text: 'You train first on kalmqa-lab, where nothing can break, then on your real journeys.',
      },
      {
        title: 'Code reviews and follow-up until the team is autonomous',
        text: "I review the team's test pull requests, comment and explain, until reviews happen without me.",
      },
    ],
    tools: ['Playwright', 'TypeScript', 'GitHub Actions', 'GitLab CI', 'kalmqa-lab'],
    proof: [
      {
        title: 'Believe',
        text: 'A Playwright stack built from scratch, and a team upskilled in 2 months (2025–2026).',
        href: '#missions',
      },
      {
        title: 'kalmqa-lab',
        text: 'The practice ground: a real, monitored stack, on which CI runs 3 Playwright scenarios on every push.',
        href: '/projects/kalmqa-lab',
      },
      {
        title: 'SenBimo',
        text: '20 Playwright E2E journeys, with and without JavaScript, on a 360 px mobile and by keyboard.',
        href: '/projects/senbimo',
      },
    ],
    prerequisites: [
      'A test environment of your application, reachable by the participants.',
      'One computer per participant, with Node.js installed.',
      'The list of test cases to automate first.',
    ],
    video: {
      src: '/offers/playwright-training/video-en.mp4',
      poster: '/offers/playwright-training/video-en.webp',
      width: 1920,
      height: 1080,
      seconds: 40,
      description:
        'Silent video, 40 seconds. A badge shows a manual test run of 186 cases, then an alert notes that it takes three days for every version. The Playwright training follows four steps: discover the first test, practise on kalmqa-lab, apply it to your application, wire the tests into your CI. On screen, a fictional editor: the learner writes their first test, on the cart, line by line, in TypeScript from day one, and it passes. A test pull request by N. Haddad, reviewed by the coach, then shows two resolved review comments, followed by the badge “Approved · CI green · 48 tests”: code review takes the team all the way to autonomy. End screen: Automation with Playwright, from manual testers to automation engineers.',
    },
  },
  'k6-training': {
    audience:
      'A team that wants to know whether its application holds the load before a traffic peak, and understand why it gives way.',
    format: 'At companies or consulting firms, on site or remote, before or during an engagement.',
    before:
      'Performance is discovered on the busiest day: the site slows down, checkout fails. Nobody has measured where the limit is, or what causes it.',
    after:
      'Load scenarios on the critical journeys, thresholds that block a deployment that is too slow, and a team that can read a result and find its cause.',
    steps: [
      {
        icon: 'route',
        title: 'Model',
        text:
          'We model the critical journeys and the traffic to hold: how many users, at what pace, on which journeys.',
      },
      {
        icon: 'code',
        title: 'Script',
        text: 'The team writes its k6 scenarios in JavaScript, in the repository, from those journeys.',
      },
      {
        icon: 'gauge',
        title: 'Block',
        text:
          'Performance thresholds, such as P95 latency or error rate, run in CI and block a deployment that exceeds them.',
      },
      {
        icon: 'chart',
        title: 'Explain',
        text:
          'We read the results in Grafana, find the cause of a slowdown and explain it to the team and decision-makers.',
      },
    ],
    deliverables: [
      {
        title: 'Load scenarios on your critical journeys',
        text: 'k6 scenarios versioned with your code, which the team knows how to evolve.',
      },
      {
        title: 'Performance thresholds that block a risky deployment',
        text: 'Explicit limits in CI: a deployment that exceeds them waits for a fix.',
      },
      {
        title: 'A team that can read and explain the results',
        text:
          'Analysis sessions on your own results, until the team finds and explains the cause of a slowdown on its own.',
      },
    ],
    tools: ['k6', 'Grafana', 'Prometheus', 'GitHub Actions', 'GitLab CI'],
    proof: [
      {
        title: 'Leetchi',
        text: 'A k6 and Grafana stack: P95 latency cut threefold under load (2022–2023).',
        href: '#missions',
      },
      {
        title: 'kalmqa-lab',
        text: 'Prometheus and Grafana on a real stack, and a real database outage played in CI on every push.',
        href: '/projects/kalmqa-lab',
      },
    ],
    prerequisites: [
      'A test environment close to production, where load bothers nobody.',
      'The critical journeys and a rough idea of the expected traffic.',
      'Access to the application metrics, or to Grafana.',
    ],
    video: {
      src: '/offers/k6-training/video-en.mp4',
      poster: '/offers/k6-training/video-en.webp',
      width: 1920,
      height: 1080,
      seconds: 40,
      description:
        'Silent video, 40 seconds. A badge announces 12,000 visitors in 5 minutes on a sale day, then an alert reports an error 503: checkout is unavailable. The training unfolds in four steps: model the journeys and traffic, script the k6 scenarios, block with thresholds in CI, explain the results. On screen, a fictional load test: the load climbs to 800 users, and the checkout P95 latency crosses the 500-millisecond threshold at 620 users. The team analysis then finds the cause, a cart query with no index: at 800 users, the P95 drops from 820 to 430 milliseconds, under the threshold: the release is unblocked. End screen: Performance testing with k6, hold the load, before your customers do.',
    },
  },
};
