import type { OfferPage, OfferSlug } from './types';

/**
 * Pages des offres, en français. Le titre, l'accroche et la liste des livrables sont ceux de la carte de l'accueil
 * (content/home.fr.ts) ; ici, le détail de la page. Les preuves ne citent que des faits déjà publiés sur le site.
 * Les offres sans page n'ont pas d'entrée : leur carte reste sans lien.
 */
export const offersFr: Partial<Record<OfferSlug, OfferPage>> = {
  'quality-audit': {
    audience: 'Une direction technique ou produit qui veut fiabiliser ses livraisons, et savoir par où commencer.',
    format: 'En mission, sur site ou à distance, avec un accès en lecture à votre code et à votre CI.',
    before:
      'Des tests existent et la CI est souvent verte, et pourtant des incidents passent en production. Personne ne sait dire où sont les vrais risques, ni par quoi commencer.',
    after:
      "Une cartographie des risques et des tests existants, un plan d'action rangé par priorité, et une équipe qui sait pourquoi chaque chantier passe avant l'autre.",
    steps: [
      {
        icon: 'target',
        title: 'Cadrer',
        text: "Un premier échange avec l'équipe et les décideurs : vos objectifs, vos parcours critiques, vos contraintes de livraison. J'obtiens un accès en lecture au code, à la CI et au suivi des incidents.",
      },
      {
        icon: 'scan',
        title: 'Analyser',
        text: "Je lis vos tests, votre CI et vos incidents de production : ce qui est couvert, ce qui ne l'est pas, ce qui échoue au hasard, ce qui ralentit les livraisons.",
      },
      {
        icon: 'map',
        title: 'Cartographier',
        text: 'Chaque parcours métier reçoit un niveau de risque, établi à partir de son impact, des tests qui le protègent et des incidents passés.',
      },
      {
        icon: 'presentation',
        title: 'Restituer',
        text: "Je présente la cartographie et le plan d'action à l'équipe, puis aux décideurs : chaque chantier a une priorité, une raison et un responsable proposé.",
      },
    ],
    deliverables: [
      {
        title: 'Cartographie des risques et des tests existants',
        text: "Un tableau par parcours métier : l'impact, les tests qui le couvrent, les incidents passés et le niveau de risque. Il se relit en quelques minutes, et il reste à l'équipe.",
      },
      {
        title: "Plan d'action priorisé",
        text: "Les chantiers rangés en « maintenant », « ensuite » et « plus tard », chacun avec sa raison d'être et un responsable proposé.",
      },
      {
        title: "Restitution à l'équipe et aux décideurs",
        text: "Une séance pour l'équipe, une autre pour les décideurs : les mêmes faits, racontés à deux niveaux de détail.",
      },
    ],
    tools: ['Playwright', 'Cypress', 'Selenium', 'k6', 'Grafana', 'GitHub Actions'],
    proof: [
      {
        title: 'France Télévisions',
        text: "Gouvernance qualité d'une plateforme OTT multicanale, suites Cypress et Playwright en CI/CD : −40 % de régressions post-déploiement (2023–2025).",
        href: '#missions',
      },
      {
        title: 'Kering',
        text: 'Automatisation de la passerelle Galassia, sur un trafic Kafka de 150 millions de messages par jour : −45 % de MTTR, aucune régression critique sur 12 mois de migration (2018–2020).',
        href: '#missions',
      },
      {
        title: 'QA360',
        text: "Mon outil pour savoir ce qu'une suite de tests a réellement exécuté, et nommer un test qui disparaît d'une exécution à l'autre.",
        href: '/projects/qa360',
      },
    ],
    prerequisites: [
      'Un accès en lecture à votre dépôt de code, à votre CI et à votre suivi des incidents.',
      "Un interlocuteur technique dans l'équipe.",
      'Un temps de restitution avec les décideurs.',
    ],
    video: {
      src: '/offers/quality-audit/video-fr.mp4',
      poster: '/offers/quality-audit/video-fr.webp',
      width: 1920,
      height: 1080,
      seconds: 40,
      description:
        "Vidéo sans son, 40 secondes. Une pastille de CI affiche 1 247 tests passés, puis une alerte signale un incident de paiement en production. L'audit qualité se déroule en quatre temps : cadrer, analyser les tests, la CI et la production, cartographier les risques, restituer. À l'écran, une cartographie fictive classe le parcours de paiement en risque élevé : trois incidents en 90 jours, aucun test de bout en bout. Le plan d'action range ensuite les chantiers par priorité, chacun avec un responsable, et il est restitué à l'équipe et aux décideurs. Écran de fin : Audit qualité, savoir où sont vos risques et par quoi commencer.",
    },
  },
  'quality-gates': {
    audience:
      "Une équipe qui livre souvent et veut arrêter une livraison à risque avant qu'elle n'atteigne ses clients.",
    format: 'En mission, sur site ou à distance, avec un accès à votre dépôt de code et à votre CI.',
    before:
      'Le code fusionné part en production sans contrôle automatique, ou avec des tests que personne ne regarde quand ils échouent. Les régressions se découvrent chez les clients.',
    after:
      "Des tests automatisés sur les parcours critiques, branchés sur la CI, et des seuils qui bloquent une livraison à risque. Chaque version livrée garde sa preuve, lisible par toute l'équipe.",
    steps: [
      {
        icon: 'route',
        title: 'Choisir',
        text:
          "Avec l'équipe et le produit, je choisis les parcours critiques à protéger en premier : ceux dont une panne coûte le plus cher.",
      },
      {
        icon: 'code',
        title: 'Automatiser',
        text:
          "J'écris ou je reprends les tests de ces parcours, avec Playwright ou Cypress pour l'interface et k6 pour la charge, dans le dépôt de l'équipe.",
      },
      {
        icon: 'verify',
        title: 'Bloquer',
        text:
          'Je branche les tests sur la CI avec des seuils : un test qui échoue ou une latence qui dépasse sa limite bloque le déploiement, avant la production.',
      },
      {
        icon: 'seal',
        title: 'Prouver',
        text:
          "Chaque livraison garde sa preuve : tests passés, mesures, décision. Les tableaux de bord la rendent lisible par l'équipe et par les décideurs.",
      },
    ],
    deliverables: [
      {
        title: 'Tests automatisés branchés sur la CI (Playwright, Cypress, k6)',
        text:
          "Les tests des parcours critiques, dans votre dépôt et joués à chaque pull request, écrits pour que l'équipe les maintienne seule.",
      },
      {
        title: 'Seuils qui bloquent un déploiement à risque',
        text:
          'Des règles explicites dans la CI : quels tests doivent passer, quelles limites de performance tenir, et qui peut lever un blocage.',
      },
      {
        title: 'Tableaux de bord et preuve de chaque livraison',
        text:
          'Pour chaque version : ce qui a été testé, le résultat, la décision. On sait ce qui est parti en production, et pourquoi.',
      },
    ],
    tools: ['Playwright', 'Cypress', 'k6', 'Grafana', 'GitHub Actions', 'GitLab CI'],
    proof: [
      {
        title: 'France Télévisions',
        text:
          'Suites Cypress et Playwright en CI/CD sur une plateforme OTT multicanale : −40 % de régressions post-déploiement (2023–2025).',
        href: '#missions',
      },
      {
        title: 'kalmqa-lab',
        text:
          'À chaque push, la CI démarre toute la pile et y joue 3 scénarios Playwright, dont une vraie panne de la base.',
        href: '/projects/kalmqa-lab',
      },
      {
        title: 'Leetchi',
        text: 'Un framework Cypress de plus de 1 000 tests E2E, avec une stack k6 et Grafana (2022–2023).',
        href: '#missions',
      },
    ],
    prerequisites: [
      'Un accès à votre dépôt de code et à la configuration de votre CI.',
      'Un environnement de test où jouer les parcours critiques.',
      "Un interlocuteur technique dans l'équipe.",
    ],
    video: {
      src: '/offers/quality-gates/video-fr.mp4',
      poster: '/offers/quality-gates/video-fr.webp',
      width: 1920,
      height: 1080,
      seconds: 40,
      description:
        "Vidéo sans son, 40 secondes. Une pastille annonce du code fusionné dans la branche principale, puis une alerte signale qu'il a été déployé sans aucun contrôle. Les quality gates se mettent en place en quatre temps : choisir les parcours critiques, automatiser les tests avec Playwright, Cypress et k6, bloquer par des seuils dans la CI, prouver chaque livraison. À l'écran, un pipeline fictif : le build et les tests unitaires passent, un test de bout en bout échoue sur un code promo, et la mise en production reste verrouillée. Le relevé des livraisons montre ensuite la version bloquée, puis sa correction, livrée avec sa preuve, lisible par toute l'équipe. Écran de fin : Quality gates dans la CI, bloquer les livraisons à risque, preuves à l'appui.",
    },
  },
  'ai-guardrails': {
    audience:
      "Une équipe qui code déjà avec des assistants ou des agents d'IA, et veut garder la main sur ce qui part en production.",
    format: 'En mission, aux côtés de votre équipe, sur site ou à distance.',
    before:
      "Des agents écrivent vite et beaucoup : des pull requests de dizaines de fichiers, relues en diagonale. Une régression passe, et personne ne sait quel changement l'a introduite.",
    after:
      'Des règles de revue écrites pour le code des agents, des tests qui protègent le comportement attendu, et une équipe qui sait refuser une fusion sans preuve.',
    steps: [
      {
        icon: 'eye',
        title: 'Observer',
        text:
          "J'observe comment l'équipe utilise l'IA aujourd'hui : les outils, les tâches confiées aux agents, la façon de relire, ce qui casse.",
      },
      {
        icon: 'rules',
        title: 'Écrire',
        text:
          "J'écris avec l'équipe les règles de revue du code produit par des agents : un test par comportement, un périmètre tenu, une relecture humaine sur les parcours sensibles.",
      },
      {
        icon: 'verify',
        title: 'Protéger',
        text:
          'Les comportements attendus deviennent des tests, joués dans la CI. Une pull request qui casse un test, ou qui sort de son périmètre, ne fusionne pas.',
      },
      {
        icon: 'users',
        title: 'Accompagner',
        text:
          "J'accompagne l'équipe sur la méthode Preuve d'abord, en revue de code et en binôme, jusqu'à ce que les règles soient les siennes.",
      },
    ],
    deliverables: [
      {
        title: 'Règles de revue pour le code écrit par des agents',
        text:
          "Une liste courte, versionnée avec le code et appliquée dans la CI : ce qu'une pull request d'agent doit prouver avant de fusionner.",
      },
      {
        title: 'Tests qui protègent le comportement attendu',
        text:
          "Des tests écrits à partir des critères d'acceptation, avant le code, qui rattrapent une régression introduite par un agent.",
      },
      {
        title: "Accompagnement de l'équipe sur la méthode",
        text:
          "Des revues et des séances en binôme sur vos vraies pull requests, pour que l'équipe garde la main sans ralentir.",
      },
    ],
    tools: ['Playwright', 'Vitest', 'GitHub Actions', 'QA360'],
    proof: [
      {
        title: "La méthode Preuve d'abord",
        text:
          "Six étapes, toujours les mêmes, du besoin métier à la preuve, et ce qui se passe quand un agent d'IA se trompe.",
        href: '#method',
      },
      {
        title: 'SenBimo',
        text: '217 fichiers Vitest, 42 fichiers pgTAP et 20 parcours E2E Playwright, joués à chaque PR.',
        href: '/projects/senbimo',
      },
      {
        title: 'QA360',
        text: 'Des preuves de tests signées Ed25519, vérifiables hors ligne par un tiers.',
        href: '/projects/qa360',
      },
    ],
    prerequisites: [
      'Un accès à votre dépôt de code et à votre CI.',
      "Les outils d'IA que l'équipe utilise déjà, ou ceux qu'elle prévoit.",
      "Un temps de revue de code avec l'équipe chaque semaine.",
    ],
    video: {
      src: '/offers/ai-guardrails/video-fr.mp4',
      poster: '/offers/ai-guardrails/video-fr.webp',
      width: 1920,
      height: 1080,
      seconds: 40,
      description:
        "Vidéo sans son, 40 secondes. Une pastille annonce qu'un agent d'IA a modifié 14 fichiers en 3 minutes, puis une alerte montre une revue expédiée : « ça a l'air bon ». Les garde-fous se mettent en place en quatre temps : observer l'usage de l'IA, écrire les règles de revue, protéger par des tests, accompagner l'équipe. À l'écran, une pull request fictive écrite par un agent : deux règles de revue passent, la troisième échoue avec trois fichiers hors périmètre, la relecture humaine du paiement reste en attente, et la fusion est bloquée. Dans l'onglet des tests, un test rouge attrape une erreur de TVA sur le total du panier, puis repasse au vert après la correction de l'agent : le contrôle a lieu avant la revue, avant la production. Écran de fin : Garde-fous pour coder avec l'IA, l'IA accélère, les tests gardent la production.",
    },
  },
  'lead-qa': {
    audience:
      'Une entreprise dont les équipes testent chacune à leur façon, et qui veut une stratégie qualité commune, suivie dans la durée.',
    format: 'En mission ou en poste, au sein de votre équipe, sur site ou à distance.',
    before:
      "Chaque équipe teste à sa façon : ici des tests manuels, là des dizaines de tests instables. Personne ne porte la qualité d'ensemble, et les indicateurs ne se comparent pas.",
    after:
      "Une stratégie de test commune, des équipes formées pour l'appliquer, et des indicateurs revus chaque mois qui montrent ce qui progresse.",
    steps: [
      {
        icon: 'chat',
        title: 'Écouter',
        text:
          "J'écoute les équipes, le produit et la direction : comment chacun teste, ce qui casse, ce qui ralentit les livraisons.",
      },
      {
        icon: 'compass',
        title: 'Définir',
        text:
          'Je définis la stratégie de test avec les équipes : quoi tester à quel niveau, les parcours critiques, les règles communes et la gouvernance.',
      },
      {
        icon: 'graduation',
        title: 'Former',
        text: 'Je forme et je coache les équipes sur leur propre code : ateliers, binômes, revues de tests.',
      },
      {
        icon: 'chart',
        title: 'Suivre',
        text:
          "Je suis quelques indicateurs dans la durée, comme les tests instables, la durée de la CI ou la couverture des parcours critiques, et je les revois chaque mois avec l'équipe.",
      },
    ],
    deliverables: [
      {
        title: 'Stratégie de test et gouvernance qualité',
        text:
          "Un document court et vivant : les niveaux de test, les parcours critiques, les règles communes, et qui décide quoi, jusqu'aux comités Go/No-Go.",
      },
      {
        title: 'Montée en compétence des équipes',
        text:
          'Des ateliers et un coaching sur le code des équipes, pour que chacune applique la stratégie sans dépendre de moi.',
      },
      {
        title: 'Indicateurs qualité suivis dans la durée',
        text:
          "Un tableau de bord partagé et une revue mensuelle avec l'équipe : on voit ce qui progresse, et ce qui reste à faire.",
      },
    ],
    tools: ['Playwright', 'Cypress', 'Cucumber', 'Xray', 'Jira', 'Grafana'],
    proof: [
      {
        title: 'Sonepar',
        text:
          '4 squads formées et coachées aux bonnes pratiques BDD, avec des tableaux de bord qualité de plus de 300 indicateurs.',
        href: '#career',
      },
      {
        title: 'France Télévisions',
        text:
          "QA Lead : gouvernance qualité d'une plateforme OTT multicanale, −40 % de régressions post-déploiement (2023–2025).",
        href: '#missions',
      },
      {
        title: 'Kering',
        text: 'Lead QA Middleware : −45 % de MTTR, aucune régression critique sur 12 mois de migration (2018–2020).',
        href: '#missions',
      },
    ],
    prerequisites: [
      'Un sponsor côté direction, qui porte la stratégie avec moi.',
      'Du temps avec chaque équipe, pour les ateliers et le coaching.',
      'Un accès aux outils de test, de CI et de suivi des incidents.',
    ],
    terms:
      'Durée et tarif sur mesure : ils dépendent de votre cahier des charges, ou de la fiche de poste pour un recrutement.',
    video: {
      src: '/offers/lead-qa/video-fr.mp4',
      poster: '/offers/lead-qa/video-fr.webp',
      width: 1920,
      height: 1080,
      seconds: 40,
      description:
        "Vidéo sans son, 40 secondes. Deux pastilles montrent deux équipes sans stratégie commune : l'une teste le paiement à la main, l'autre traîne 40 tests instables sur le catalogue. Le rôle de Lead QA se déroule en quatre temps : écouter les équipes et le produit, définir la stratégie de test, former les équipes, suivre les indicateurs. À l'écran, une stratégie fictive en pyramide, partagée par les deux équipes : les tests unitaires pour chaque règle métier, les tests d'API pour chaque contrat entre services, et au sommet les tests de bout en bout des 20 parcours critiques. Trois indicateurs fictifs, revus chaque mois avec l'équipe, comparent ensuite le mois 1 au mois 6 : les tests instables passent de 40 à 6, la durée de la CI de 38 à 14 minutes, et les parcours critiques couverts de 7 à 18 sur 20. Écran de fin : Lead QA dans votre équipe, en mission ou en poste, une qualité qui dure.",
    },
  },
  'ai-agents-training': {
    audience:
      "Des équipes de développement et de test, en entreprise ou en ESN, qui livrent du code écrit avec des agents d'IA.",
    format: 'En entreprise ou en ESN, sur site ou à distance, avant ou pendant une mission.',
    before:
      "Les agents ouvrent des dizaines de pull requests par sprint. L'équipe relit ce qu'elle peut, et ne sait pas prouver que ce qui part en production fait ce qui était demandé.",
    after:
      "Une équipe qui cadre le besoin, écrit les tests d'abord, garde la CI et prouve chaque livraison, puis continue seule.",
    steps: [
      {
        icon: 'compass',
        title: 'Cadrer',
        text:
          "Un atelier sur un vrai besoin de votre produit : écrire des critères d'acceptation clairs, validés par le métier, avant de confier quoi que ce soit à un agent.",
      },
      {
        icon: 'checklist',
        title: 'Spécifier',
        text:
          "Les critères deviennent des tests, écrits avant le code. L'agent code ensuite contre ces tests, pas contre une intuition.",
      },
      {
        icon: 'verify',
        title: 'Garder',
        text:
          "On branche les quality gates de la méthode dans votre CI : rien ne fusionne sans que les tests du contrat passent, que le code vienne d'un humain ou d'un agent.",
      },
      {
        icon: 'seal',
        title: 'Prouver',
        text:
          'Chaque livraison réunit sa preuve : critères, tests verts, quality gates passées, relecture humaine là où elle compte.',
      },
    ],
    deliverables: [
      {
        title: 'Des ateliers pratiques sur votre code',
        text:
          "Des ateliers en petits groupes, sur votre dépôt et vos besoins réels : chaque participant repart avec du code et des tests qu'il a écrits.",
      },
      {
        title: 'Les garde-fous de la méthode, adaptés à votre CI',
        text: "Les quality gates et les règles de revue, configurées dans votre CI et documentées pour l'équipe.",
      },
      {
        title: "Une équipe capable de prouver ce qu'elle livre",
        text: "À la fin du parcours, l'équipe produit seule la preuve de chaque livraison, et sait l'expliquer.",
      },
    ],
    tools: ['Playwright', 'Vitest', 'GitHub Actions', 'GitLab CI', 'QA360'],
    proof: [
      {
        title: "La méthode Preuve d'abord",
        text:
          "Cadrer, spécifier, garder, prouver : les étapes travaillées en atelier viennent de ma méthode, présentée sur l'accueil.",
        href: '#method',
      },
      {
        title: 'SenBimo',
        text:
          '217 fichiers Vitest, 42 fichiers pgTAP et 20 parcours Playwright joués à chaque PR : la preuve avant la fusion.',
        href: '/projects/senbimo',
      },
      {
        title: 'QA360',
        text:
          "Un outil pour prouver ce qu'une suite de tests a réellement exécuté : des preuves signées, vérifiables hors ligne par un tiers.",
        href: '/projects/qa360',
      },
    ],
    prerequisites: [
      'Un dépôt de code réel sur lequel travailler pendant les ateliers.',
      "Les outils d'IA que l'équipe utilise, avec les accès nécessaires.",
      "Des créneaux réguliers où l'équipe est disponible ensemble.",
    ],
    video: {
      src: '/offers/ai-agents-training/video-fr.mp4',
      poster: '/offers/ai-agents-training/video-fr.webp',
      width: 1920,
      height: 1080,
      seconds: 40,
      description:
        "Vidéo sans son, 40 secondes. Une pastille compte 38 pull requests écrites par des agents ce sprint, puis une alerte rappelle qu'aucune n'a de preuve de livraison. La méthode Preuve d'abord se déroule en quatre temps : cadrer le besoin et les critères, spécifier les tests d'abord, garder par des quality gates, prouver, preuve et impact à l'appui. À l'écran, un atelier fictif sur le dépôt d'une boutique en ligne : trois critères d'acceptation, dont deux ont déjà leur test, avec les quatre participants : les tests d'abord, puis l'agent code. L'onglet de la livraison v3.2 coche ensuite sa preuve, trois critères et trois tests verts, quality gates passées, relecture humaine du paiement, et reçoit le tampon « Prouvé » : l'équipe continue seule. Écran de fin : Tester et livrer avec des agents d'IA, garder la main sur le code écrit par des agents.",
    },
  },
  'playwright-training': {
    audience:
      'Des testeurs manuels, ou une équipe qui débute en automatisation, qui veulent écrire et maintenir leurs propres tests Playwright.',
    format: 'En entreprise ou en ESN, sur site ou à distance, avant ou pendant une mission.',
    before:
      'Chaque version repasse par une recette manuelle de plusieurs jours, avec des centaines de cas. Les testeurs connaissent le produit, mais pas encore le code des tests.',
    after:
      "Des testeurs qui écrivent des tests Playwright en TypeScript, les relisent en revue de code et les branchent sur la CI, sans dépendre d'un expert.",
    steps: [
      {
        icon: 'demo',
        title: 'Découvrir',
        text:
          "Le premier test, écrit le premier jour : ouvrir une page, cliquer, vérifier. On comprend ce qu'un test automatisé vérifie, et ce qu'il ne vérifie pas.",
      },
      {
        icon: 'lab',
        title: 'Pratiquer',
        text:
          'Des exercices progressifs sur kalmqa-lab, une vraie application de démonstration : sélecteurs accessibles, attentes, données de test, fixtures.',
      },
      {
        icon: 'code',
        title: 'Appliquer',
        text:
          'Les mêmes réflexes sur votre application : chacun automatise des cas de sa recette, en commençant par les parcours critiques.',
      },
      {
        icon: 'merge',
        title: 'Brancher',
        text: "Les tests rejoignent votre CI, avec des revues de code régulières jusqu'à ce que l'équipe avance seule.",
      },
    ],
    deliverables: [
      {
        title: 'Un parcours progressif, du premier test à la CI',
        text:
          'Un programme découpé en étapes courtes, adapté au niveau de départ de chacun, avec des objectifs vérifiables à chaque étape.',
      },
      {
        title: 'Des exercices sur kalmqa-lab, puis sur votre application',
        text: "On s'entraîne d'abord sur kalmqa-lab, où rien ne peut casser, puis sur vos parcours réels.",
      },
      {
        title: "Revue de code et suivi jusqu'à l'autonomie",
        text:
          "Je relis les pull requests de tests de l'équipe, je commente et j'explique, jusqu'à ce que les revues se fassent sans moi.",
      },
    ],
    tools: ['Playwright', 'TypeScript', 'GitHub Actions', 'GitLab CI', 'kalmqa-lab'],
    proof: [
      {
        title: 'Believe',
        text: 'Une stack Playwright montée de zéro, et une équipe montée en compétence en 2 mois (2025–2026).',
        href: '#missions',
      },
      {
        title: 'kalmqa-lab',
        text:
          "Le terrain d'exercice : une vraie pile supervisée, sur laquelle la CI joue 3 scénarios Playwright à chaque push.",
        href: '/projects/kalmqa-lab',
      },
      {
        title: 'SenBimo',
        text: '20 parcours E2E Playwright, avec et sans JavaScript, sur mobile 360 px et au clavier.',
        href: '/projects/senbimo',
      },
    ],
    prerequisites: [
      'Un environnement de test de votre application, accessible aux participants.',
      'Un poste par participant, avec Node.js installé.',
      'La liste des cas de recette à automatiser en premier.',
    ],
    video: {
      src: '/offers/playwright-training/video-fr.mp4',
      poster: '/offers/playwright-training/video-fr.webp',
      width: 1920,
      height: 1080,
      seconds: 40,
      description:
        "Vidéo sans son, 40 secondes. Une pastille affiche une recette manuelle de 186 cas, puis une alerte rappelle qu'elle prend trois jours à chaque version. La formation Playwright suit quatre étapes : découvrir le premier test, pratiquer sur kalmqa-lab, appliquer sur votre application, brancher les tests dans votre CI. À l'écran, un éditeur fictif : l'apprenant écrit son premier test, sur le panier, ligne à ligne, en TypeScript dès le premier jour, et le test passe au vert. Une pull request de tests de N. Haddad, relue par le coach, montre ensuite deux commentaires de revue résolus, puis le badge « Approuvée · CI verte · 48 tests » : la revue de code accompagne l'équipe jusqu'à l'autonomie. Écran de fin : Automatisation avec Playwright, des testeurs manuels aux automaticiens.",
    },
  },
  'k6-training': {
    audience:
      'Une équipe qui veut savoir si son application tient la charge avant un pic de trafic, et comprendre pourquoi elle cède.',
    format: 'En entreprise ou en ESN, sur site ou à distance, avant ou pendant une mission.',
    before:
      "La performance se découvre le jour de la forte affluence : le site ralentit, le paiement tombe. Personne n'a mesuré où se trouve la limite, ni ce qui la provoque.",
    after:
      'Des scénarios de charge sur les parcours critiques, des seuils qui bloquent un déploiement trop lent, et une équipe qui sait lire un résultat et en trouver la cause.',
    steps: [
      {
        icon: 'route',
        title: 'Modéliser',
        text:
          "On modélise les parcours critiques et le trafic à tenir : combien d'utilisateurs, à quel rythme, sur quels parcours.",
      },
      {
        icon: 'code',
        title: 'Scripter',
        text: "L'équipe écrit ses scénarios k6 en JavaScript, dans le dépôt, à partir de ces parcours.",
      },
      {
        icon: 'gauge',
        title: 'Bloquer',
        text:
          "Des seuils de performance, comme la latence P95 ou le taux d'erreur, sont joués dans la CI et bloquent un déploiement qui les dépasse.",
      },
      {
        icon: 'chart',
        title: 'Expliquer',
        text:
          "On lit les résultats dans Grafana, on trouve la cause d'un ralentissement et on l'explique à l'équipe et aux décideurs.",
      },
    ],
    deliverables: [
      {
        title: 'Des scénarios de charge sur vos parcours critiques',
        text: "Des scénarios k6 versionnés avec votre code, que l'équipe sait faire évoluer.",
      },
      {
        title: 'Des seuils de performance qui bloquent un déploiement à risque',
        text: 'Des limites explicites dans la CI : un déploiement qui les dépasse attend une correction.',
      },
      {
        title: 'Une équipe qui sait lire et expliquer les résultats',
        text:
          "Des séances d'analyse sur vos propres résultats, jusqu'à ce que l'équipe trouve et explique seule la cause d'une dégradation.",
      },
    ],
    tools: ['k6', 'Grafana', 'Prometheus', 'GitHub Actions', 'GitLab CI'],
    proof: [
      {
        title: 'Leetchi',
        text: 'Une stack k6 et Grafana : latence P95 divisée par 3 sous charge (2022–2023).',
        href: '#missions',
      },
      {
        title: 'kalmqa-lab',
        text: 'Prometheus et Grafana sur une vraie pile, et une vraie panne de la base jouée en CI à chaque push.',
        href: '/projects/kalmqa-lab',
      },
    ],
    prerequisites: [
      'Un environnement de test proche de la production, où la charge ne gêne personne.',
      'Les parcours critiques et un ordre de grandeur du trafic attendu.',
      "Un accès aux métriques de l'application, ou à Grafana.",
    ],
    video: {
      src: '/offers/k6-training/video-fr.mp4',
      poster: '/offers/k6-training/video-fr.webp',
      width: 1920,
      height: 1080,
      seconds: 40,
      description:
        "Vidéo sans son, 40 secondes. Une pastille annonce 12 000 visiteurs en 5 minutes un jour de soldes, puis une alerte signale une erreur 503 : le paiement est indisponible. La formation se déroule en quatre temps : modéliser les parcours et le trafic, scripter les scénarios k6, bloquer par des seuils dans la CI, expliquer les résultats. À l'écran, un test de charge fictif : la charge monte jusqu'à 800 utilisateurs, et la latence P95 du paiement franchit le seuil de 500 millisecondes à 620 utilisateurs. L'analyse de l'équipe trouve ensuite la cause, une requête du panier sans index : à 800 utilisateurs, le P95 passe de 820 à 430 millisecondes, sous le seuil : le déploiement est débloqué. Écran de fin : Tests de performance avec k6, tenir la charge, avant vos clients.",
    },
  },
};
