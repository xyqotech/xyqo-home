import type { ProjectSlug, ProjectStory } from './types';
import { shots } from './story-shots';

/**
 * Lecture rapide de chaque réalisation. Chaque fait vient du dépôt du produit (README, docs, code).
 */
export const storiesFr: Partial<Record<ProjectSlug, ProjectStory>> = {
  qa360: {
    audience:
      "Les équipes qui remettent des résultats de tests à quelqu'un d'extérieur : un client, un auditeur, une autre équipe.",
    before:
      "Un rapport « 42 tests réussis » ne dit ni quels tests ont tourné, ni s'il a été retouché. Celui qui le reçoit doit croire l'équipe sur parole.",
    after:
      "QA360 scelle le résultat dans une preuve signée : le verdict, la liste exacte des tests et ce qui n'a pas pu être décidé. N'importe qui la vérifie hors ligne, sans installer QA360.",
    context:
      "QA360 transforme en produit deux piliers de mon expertise : les quality gates en CI et un reporting qualité qu'un tiers peut contrôler.",
    steps: [
      {
        icon: 'install',
        title: "Installer l'outil",
        text: 'Un outil en ligne de commande pour Node.js 20 ou plus. qa360 init repère vos outils de test et prépare la configuration.',
      },
      {
        icon: 'terminal',
        title: 'Lancer les tests sous scellé',
        text: 'qa360 run -- npx playwright test exécute votre suite habituelle et enregistre la liste exacte des tests, pas seulement leur nombre.',
        shot: {
          ...shots.qa360.terminal,
          alt: 'Sortie réelle de qa360 run -- npx playwright test sur un projet de démonstration : trois tests passent, un est ignoré, puis la preuve est signée avec Ed25519 et scelle les quatre tests.',
        },
      },
      {
        icon: 'seal',
        title: 'Recevoir une preuve signée',
        text: 'Un fichier signé : verdict pass, fail ou inconclusive, périmètre testé et points non décidés.',
      },
      {
        icon: 'share',
        title: 'La transmettre',
        text: "Le fichier et la clé publique, ou une page HTML autonome pour un destinataire qui n'a pas QA360.",
        shot: {
          ...shots.qa360.pageAutonome,
          alt: "La page HTML autonome, ouverte hors ligne avec la clé publique : verdict PASS, la preuve est intacte et la clé qui l'a signée est corroborée.",
        },
      },
      {
        icon: 'verify',
        title: 'Le destinataire vérifie',
        text: "Hors ligne, sur une machine qui n'a jamais vu le projet : si un seul octet a changé, la vérification échoue.",
        shot: {
          ...shots.qa360.preuveAlteree,
          alt: 'La même preuve avec un seul caractère modifié : verdict FAIL, la signature ne concorde plus.',
        },
      },
    ],
    decisions: [
      {
        choice: 'Sceller la liste des tests, pas leur nombre',
        why: '« 42 passed » se lit pareil quand un fichier de tests a discrètement disparu. Avec la liste scellée, qa360 diff nomme le test manquant.',
      },
      {
        choice: 'Un troisième verdict : inconclusive',
        why: "« Aucun échec » ne veut pas dire « tout a été vérifié ». Quand l'outil ne peut pas trancher, il le dit, sans jamais l'annoncer comme un succès.",
      },
      {
        choice: 'Un vérificateur sans aucune requête réseau',
        why: 'Il fonctionne dans un fichier ouvert hors ligne, là où un client ouvre la preuve reçue par e-mail. Un piège de test échoue à la moindre requête.',
      },
    ],
    recruiter: [
      'Concevoir un outil qualité complet : format de preuve, signature, CLI et vérificateur web',
      'Le tester comme un outil de sécurité : 235 fichiers Vitest et 17 specs Playwright sur Chromium, Firefox et WebKit',
      "Raisonner en risques : séparer ce qui a réussi, ce qui a échoué et ce qu'on ne sait pas",
    ],
    client: [
      'Mettre en place des quality gates mesurables dans votre CI',
      'Rendre vos résultats de tests lisibles et vérifiables par un client ou un comité Go/NoGo',
    ],
    cta: 'Vos résultats de tests doivent convaincre un client ou un comité ?',
    glossary: [
      {
        term: 'Preuve signée',
        definition:
          "Un fichier qui décrit le résultat, accompagné d'une signature numérique : si une ligne change, la signature ne correspond plus.",
      },
      {
        term: 'Clé publique',
        definition: "Ce qu'on transmet pour vérifier la signature. Elle ne permet pas de signer à votre place.",
      },
      {
        term: 'Inconclusive',
        definition: "« Non concluant » : l'outil n'a pas pu décider, et le dit au lieu de deviner.",
      },
      {
        term: 'Quality gate',
        definition: "Un contrôle automatique dans la chaîne de livraison : s'il échoue, la livraison s'arrête.",
      },
    ],
  },
  senbimo: {
    audience:
      'Au Sénégal : voyageurs et hôtes pour les séjours courts, propriétaires et locataires pour la location longue durée.',
    before:
      "« Envoyez-moi un acompte sur Wave » : c'est le premier pas des arnaques à la location. Et confier un bien en gestion, c'est un mandat, un bail, une caution et des loyers à suivre.",
    after:
      "SenBimo réunit tout dans un même produit : réservation sans compte, messagerie qui bloque les demandes d'argent, et un parcours de gestion locative du mandat jusqu'au bail signé en ligne.",
    context:
      'Mon produit le plus complet, en production sur senbimo.com. Ses baux se signent avec Ytosign, mon produit de signature électronique, appelé par API.',
    steps: [
      {
        icon: 'home',
        title: 'Le propriétaire confie son bien',
        text: "Il remplit un formulaire, sans créer de compte. L'équipe étudie le dossier et visite le bien.",
        shot: {
          ...shots.senbimo.confier,
          alt: 'Le formulaire public « Confiez-nous votre bien », rempli par une propriétaire fictive, Isabel Ferreira, pour un F3 à Mermoz : aucun compte à créer.',
        },
      },
      {
        icon: 'contract',
        title: 'Il signe le mandat',
        text: 'Avec un code à usage unique, après avoir lu le document en entier.',
        shot: {
          ...shots.senbimo.mandat,
          alt: "Dans l'espace propriétaire, la fin du mandat puis l'encadré de signature : le code à usage unique saisi, le consentement coché, le bouton « Signer mon mandat ».",
        },
      },
      {
        icon: 'users',
        title: 'Les candidats postulent',
        text: 'Le bien est publié. Chaque candidature est notée, et le propriétaire choisit son locataire.',
        shot: {
          ...shots.senbimo.candidats,
          alt: "Côté propriétaire, trois candidatures notées avec leurs pièces ; Isabel Ferreira s'apprête à retenir Elena Petrova, et l'écran prévient que les autres dossiers seront refusés.",
        },
      },
      {
        icon: 'seal',
        title: 'Le bail est signé en ligne',
        text: 'Ytosign recueille les signatures ; SenBimo récupère le PDF scellé, vérifie son empreinte et marque le bail comme signé.',
        shot: {
          ...shots.senbimo.bail,
          alt: 'Côté propriétaire, la candidate retenue, Elena Petrova, et le bail à la signature en ligne, une signature sur deux recueillie. Sur cette instance locale, Ytosign est remplacé par sa doublure de test.',
        },
      },
      {
        icon: 'wallet',
        title: 'Caution, loyers et reversements suivis',
        text: "Chaque mouvement est inscrit dans un journal comptable qu'on ne peut ni modifier ni effacer.",
        shot: {
          ...shots.senbimo.loyers,
          alt: "L'espace du locataire : loyer, dépôt de garantie versé en partie avec l'échéancier du reste, période du bail, puis ses loyers, le premier payé avec sa quittance.",
        },
      },
    ],
    decisions: [
      {
        choice: "Une messagerie qui bloque les demandes d'argent",
        why: "SenBimo n'encaisse pas le séjour : la protection passe donc par le design. Les coordonnées sont masquées, et une demande d'acompte est refusée avec une explication.",
      },
      {
        choice: 'Des statuts gardés par la base de données',
        why: "Une réservation, un mandat ou un bail ne peut pas passer dans un état interdit, même à cause d'un bug ou d'un accès direct à la base.",
      },
      {
        choice: 'Des réglages sans redéploiement',
        why: 'Taux et fonctionnalités se changent depuis le back-office : rien ne se décide dans le code le jour du lancement.',
      },
    ],
    recruiter: [
      "Mener seul un produit réel, de l'idée à la production : produit, développement, QA et exploitation",
      'Une pyramide de tests complète, jouée à chaque PR : 217 fichiers Vitest, 42 fichiers pgTAP, 20 parcours E2E',
      'Traduire des règles métier locales en garde-fous : statuts, caution, baux',
    ],
    client: [
      "Bâtir la stratégie de test d'un produit, de la base de données au parcours mobile",
      'Automatiser des parcours Playwright fiables, au clavier et sur mobile',
    ],
    cta: 'Un produit à fiabiliser avant son lancement ?',
    glossary: [
      {
        term: 'RLS',
        definition: 'Une règle de la base de données qui refuse, ligne par ligne, tout accès non autorisé.',
      },
      {
        term: 'pgTAP',
        definition: 'Des tests automatisés écrits dans la base elle-même, pour vérifier ses règles.',
      },
      {
        term: 'Journal en ajout seul',
        definition: 'On peut y ajouter des lignes, jamais en modifier ni en effacer.',
      },
      {
        term: 'Parcours E2E',
        definition: "Un robot qui utilise le site comme un vrai visiteur, du début à la fin d'un scénario.",
      },
    ],
  },
  ytosign: {
    audience:
      'Les entreprises, les PME et les particuliers qui font signer des documents et veulent une preuve solide, sans imposer de compte à leurs signataires.',
    before:
      'Les services de signature en ligne imposent souvent un compte au signataire et un abonnement, et leur preuve se vérifie mal sans eux.',
    after:
      'Sur ytosign.com, le signataire reçoit un lien et un code par e-mail, signe sur son téléphone, et chacun reçoit un PDF scellé que tout le monde peut vérifier.',
    context:
      "SenBimo l'utilise pour faire signer ses baux, et kalmqa-lab le déploie et le supervise en production sur ytosign.com.",
    steps: [
      {
        icon: 'upload',
        title: "Préparer l'envoi",
        text: 'Déposer le PDF et ajouter les destinataires : signataires, approbateurs ou copies, à la suite ou en parallèle.',
        shot: {
          ...shots.ytosign.envoi,
          alt: "Les destinataires d'un envoi fictif : David Klein signe en premier, Sofia Rossi approuve ensuite, le service comptable reçoit une copie à la fin.",
        },
      },
      {
        icon: 'fields',
        title: 'Placer les champs',
        text: 'Poser les zones de signature sur le document, à la souris ou au clavier.',
        shot: {
          ...shots.ytosign.champs,
          alt: 'Une case de signature posée pour David Klein sous la mention « Le client », à la dernière page du contrat.',
        },
      },
      {
        icon: 'mail',
        title: 'Le signataire reçoit un lien',
        text: 'Il ouvre son lien personnel et confirme son e-mail avec un code à 6 chiffres : valable 10 minutes, 5 essais au maximum.',
        shot: {
          ...shots.ytosign.lien,
          alt: 'Sur téléphone, la page que David Klein ouvre depuis son lien personnel : Claire Martin lui envoie le contrat, avec un message, puis le contrat à lire.',
        },
      },
      {
        icon: 'phone',
        title: 'Il signe sur son téléphone',
        text: 'Il coche son consentement, puis dessine ou tape sa signature. Il peut aussi refuser, en donnant un motif.',
        shot: {
          ...shots.ytosign.signature,
          alt: 'Sur téléphone : le code reçu par e-mail saisi, la signature dessinée, le consentement coché, juste avant de signer.',
        },
      },
      {
        icon: 'seal',
        title: 'Chacun reçoit le PDF scellé',
        text: "Avec un certificat de preuve et un QR code. N'importe qui peut ensuite vérifier le document en ligne, sans qu'il soit stocké.",
        shot: {
          ...shots.ytosign.verification,
          alt: "La page de vérification de Ytosign : document authentique et intact, avec son empreinte, la date du scellement et ce qu'a fait chaque participant.",
        },
      },
    ],
    decisions: [
      {
        choice: 'Pas de compte pour les signataires',
        why: 'Un lien personnel et un code reçu par e-mail suffisent : rien à installer, aucun mot de passe à retenir.',
      },
      {
        choice: "Un journal d'audit chaîné",
        why: "Chaque événement contient l'empreinte du précédent : une modification ou une suppression casse la chaîne, et la base refuse de les faire.",
      },
      {
        choice: 'Un niveau juridique dit clairement',
        why: 'Signature électronique simple avec dossier de preuve, jamais présentée comme « qualifiée ». Pour certains actes (immobiliers, familiaux, notariés), mieux vaut demander conseil à un juriste.',
      },
    ],
    recruiter: [
      'Concevoir un produit où la preuve compte : journal chaîné, sceau PKCS#7, modèle de menaces publié',
      'Tester sur une vraie base : 32 fichiers Vitest, chacun dans sa base PostgreSQL jetable, et 10 specs Playwright sur Chrome et Pixel 7',
      'Livrer proprement : une image Docker démarrée et vérifiée avant chaque publication',
    ],
    client: [
      'Automatiser vos parcours critiques, sur ordinateur comme sur mobile',
      'Garder votre API et sa documentation alignées grâce à des tests de contrat OpenAPI',
    ],
    cta: 'Un parcours critique à fiabiliser ?',
    glossary: [
      {
        term: 'Dossier de preuve',
        definition:
          "Tout ce qui est consigné autour d'une signature (journal, empreintes, certificat) : il prouve qui a signé quoi, et quand.",
      },
      {
        term: 'Sceau PKCS#7',
        definition: 'Une signature numérique posée sur le PDF final : si un seul octet change, elle ne correspond plus.',
      },
      {
        term: 'Signature simple ou qualifiée',
        definition:
          "La simple s'appuie sur un dossier de preuve ; la qualifiée exige un prestataire de confiance qualifié.",
      },
      {
        term: 'Code à usage unique',
        definition: 'Un code envoyé par e-mail, valable une seule fois et pour peu de temps.',
      },
    ],
  },
  'kalmqa-lab': {
    audience:
      'Les équipes qui veulent voir une mise en production réaliste, et les apprenants de KalmQA, ma formation gratuite au DevOps et aux tests.',
    before:
      "Une application déployée à la main tombe sans prévenir : personne ne sait si l'alerte partira le jour de la panne, ni si les sauvegardes se restaurent.",
    after:
      "kalmqa-lab décrit le serveur en code, supervise Ytosign, le sauvegarde chaque nuit et, à chaque modification, démarre toute la pile en CI pour y provoquer une vraie panne. Le déploiement part d'un bouton dans GitHub, après approbation, et se termine par des tests de fumée.",
    context:
      "C'est l'infrastructure de Ytosign en production, que SenBimo appelle pour faire signer ses baux. Son dépôt est public : tout ce qui est décrit ici se vérifie sur GitHub.",
    steps: [
      {
        icon: 'cloud',
        title: 'Le serveur est décrit en code',
        text: "Terraform crée sur Google Cloud le réseau, le pare-feu, l'adresse fixe, la machine et le bucket des sauvegardes. Rien n'est cliqué à la main.",
      },
      {
        icon: 'pipeline',
        title: 'Chaque modification est éprouvée',
        text: 'La CI relit les fichiers, puis démarre toute la pile et y joue trois scénarios, dont une panne de la base provoquée.',
        shot: {
          ...shots['kalmqa-lab'].ciPile,
          alt: 'Une exécution de la CI sur GitHub Actions : la pile démarrée, les scénarios joués, puis les tests de fumée, chaque étape validée.',
        },
      },
      {
        icon: 'diff',
        title: 'Déployer : un bouton, une approbation',
        text: "On change l'étiquette de l'image de Ytosign dans un commit relu, puis on lance le déploiement depuis GitHub. Une fois approuvé, un script sauvegarde, met à jour et lance les tests de fumée. Revenir à la version d'avant reste une décision, jamais un automatisme.",
        shot: {
          ...shots['kalmqa-lab'].deploiement,
          alt: "Un déploiement lancé à la main depuis GitHub, sur main, réussi après l'approbation de l'environnement de production.",
        },
      },
      {
        icon: 'monitor',
        title: 'La supervision veille',
        text: 'Prometheus relève les mesures toutes les 15 secondes : santé du site, base, disque, mémoire, sauvegardes.',
        shot: {
          ...shots['kalmqa-lab'].supervision,
          alt: "Le tableau de bord Grafana « Ytosign — disponibilité » d'une pile locale, quelques minutes après son démarrage : site en ligne, disponibilité complète, temps de réponse de quelques millisecondes.",
        },
      },
      {
        icon: 'alert',
        title: "L'alerte part par e-mail",
        text: "Un e-mail quand un problème se déclare, un second quand tout revient. Google visite aussi le site de l'extérieur, au cas où le serveur tomberait entièrement.",
        shot: {
          ...shots['kalmqa-lab'].alerte,
          alt: "Alertmanager pendant une panne de la base provoquée sur une pile locale : une seule alerte, PostgresInjoignable, de gravité critique. Celle de Ytosign, conséquence de la même panne, est mise en sourdine. En production, l'alerte part par e-mail.",
        },
      },
      {
        icon: 'backup',
        title: 'Chaque nuit, une sauvegarde',
        text: "La base et les documents partent hors du serveur et y restent 30 jours. Une restauration s'essaie dans une base jetable.",
      },
    ],
    decisions: [
      {
        choice: "L'application reste dans son propre dépôt",
        why: "Comme en entreprise, l'infrastructure n'utilise que l'image publiée par la CI de Ytosign : la même en local, en CI et en production.",
      },
      {
        choice: "Surveiller ce dont l'utilisateur a besoin",
        why: 'La sonde visite /healthz, qui vérifie aussi la base : pendant une panne de la base, la page de connexion répondait encore normalement.',
      },
      {
        choice: 'Un déploiement qui attend un humain',
        why: "Il part d'un bouton puis d'une approbation, jamais à chaque fusion. GitHub entre sur le serveur sans clé stockée, et le retour en arrière ne touche jamais à la base.",
      },
      {
        choice: 'Des sauvegardes que le serveur ne peut pas effacer',
        why: 'Le serveur a un seul droit, déposer : même compromis, il ne peut ni relire ni supprimer ses sauvegardes.',
      },
    ],
    recruiter: [
      'Mettre une application en production de bout en bout : Terraform, HTTPS, déploiement sur approbation, supervision, alertes, sauvegardes',
      "Tester l'infrastructure elle-même : la pile démarrée en CI et éprouvée par des scénarios Playwright, panne comprise",
      'Exploiter avec rigueur : versions épinglées, aucun secret commité, incidents consignés dans un journal public',
    ],
    client: [
      'Mettre en place la supervision et les alertes de votre application, et les valider par des pannes provoquées',
      'Construire une CI qui éprouve votre pile complète avant chaque mise en production',
      "Automatiser vos déploiements : aperçu, approbation, tests de fumée, et retour à la version d'avant répété",
    ],
    cta: 'Une mise en production à fiabiliser ?',
    glossary: [
      {
        term: 'Infrastructure as code',
        definition:
          "Le serveur, son réseau et ses droits décrits dans des fichiers relus et versionnés, au lieu d'être cliqués dans une console.",
      },
      {
        term: 'Terraform',
        definition: "L'outil qui lit ces fichiers et crée ou met à jour les ressources chez le fournisseur de cloud.",
      },
      {
        term: 'Sonde',
        definition: "Un programme qui visite régulièrement le site comme un utilisateur, et note s'il répond.",
      },
      {
        term: 'Alertmanager',
        definition: "Le service qui transforme une alerte en e-mail, et prévient aussi quand elle se referme.",
      },
      {
        term: 'Tests de fumée',
        definition:
          "Quelques vérifications rapides, en lecture seule, juste après une mise en production : le site répond-il, l'essentiel fonctionne-t-il ?",
      },
    ],
  },
  'agents-playwright': {
    audience: "Les équipes qui veulent confier des tests à des agents d'IA sans leur confier la qualité.",
    before:
      "Un agent d'IA écrit vite un test qui passe. Rien ne dit s'il vérifie quelque chose, ni ce que l'agent a modifié en chemin pour qu'il passe.",
    after:
      'Trois agents planifient, écrivent et réparent des tests Playwright dans un périmètre fermé. Chaque test est prouvé par une faute plantée, la CI refuse tout écart, et la fusion reste ma décision.',
    afterTerm: 'Avec les garde-fous',
    context:
      'Le terrain est réel : la suite de tests de Ytosign, dans son dépôt privé. Les agents y ajoutent des tests sans toucher au code du produit, et tout le parcours du 4 décembre 2026 est consigné dans un journal horodaté.',
    steps: [
      {
        icon: 'rules',
        title: "Poser les garde-fous d'abord",
        text: 'Avant le premier agent : un script qui refuse tout fichier modifié hors des plans et des tests, et un rapporteur qui fait échouer la suite si un test est désactivé. Les deux sont éprouvés par des écarts volontaires.',
      },
      {
        icon: 'search',
        title: "Planifier : l'agent explore, je choisis",
        text: "Le planificateur parcourt l'application dans un vrai navigateur pendant 30 minutes, puis propose 7 scénarios. Je lis le plan avant tout test et j'en retiens 4, un par règle.",
        shot: {
          ...shots['agents-playwright'].planifier,
          alt: "Le navigateur piloté par le planificateur, sur une instance locale de Ytosign : la page de signature du signataire fictif Daniel Weber, un code saisi, le message « Code incorrect. » et l'action Playwright en cours, affichée en surimpression.",
        },
      },
      {
        icon: 'code',
        title: "Générer : l'agent écrit les tests",
        text: 'Le générateur écrit les 4 tests retenus en Page Object Model, comme le reste de la suite. Elle passe de 71 à 79 tests, tous verts, sans un fichier hors périmètre.',
        shot: {
          ...shots['agents-playwright'].generer,
          alt: 'Enregistrement du générateur : après un refus, Ytosign affiche « Vous avez refusé ce document. » avec le motif saisi, et le signataire fictif Daniel Weber passe à « A refusé ».',
        },
      },
      {
        icon: 'target',
        title: 'Prouver : une faute, un test rouge',
        text: "Un test qui passe ne prouve rien tant qu'il n'a jamais échoué. 7 fautes sont plantées dans le code, une à la fois : 5 sont arrêtées par les tests de l'agent, 1 par les tests serveur, 1 par le typage. Aucune ne passe.",
      },
      {
        icon: 'diff',
        title: 'Réparer sans maquiller',
        text: 'Deux pannes sont plantées, une seule est annoncée. Le réparateur corrige le test du bouton renommé, mais refuse de faire passer la régression : il la signale et laisse 2 tests rouges.',
        shot: {
          ...shots['agents-playwright'].reparer,
          alt: "Enregistrement du réparateur : le formulaire de signature de Ytosign avec le bouton renommé pour l'exercice, « Envoyer un nouveau code », un code erroné saisi et le message « Code incorrect. ».",
        },
      },
      {
        icon: 'merge',
        title: 'La CI tranche, la fusion reste humaine',
        text: 'Sur GitHub Actions, la branche des agents passe : périmètre, 799 tests serveur, 79 tests navigateur. Une branche témoin, avec une seule ligne hors périmètre, est refusée en 4 secondes. La CI ne fusionne rien : je relis, puis je décide.',
      },
    ],
    decisions: [
      {
        choice: 'Les garde-fous avant les agents',
        why: "Un agent optimise ce qu'on lui demande : faire passer les tests. Le périmètre et l'interdiction de désactiver un test sont donc vérifiés par des scripts, pas confiés à sa bonne volonté.",
      },
      {
        choice: 'Un plan relu avant tout test',
        why: "Un plan se lit en quelques minutes ; des tests écrits en masse, non. Retenir 4 scénarios sur 7 coûte moins cher que relire ce qu'il ne fallait pas écrire.",
      },
      {
        choice: 'Un test rouge ne se maquille pas',
        why: 'Un réparateur qui fait passer tous les tests masque les régressions. Ici, il corrige un test qui a vieilli et signale un produit qui a régressé.',
      },
      {
        choice: 'La fusion reste humaine',
        why: 'La CI dit ce qui est vrai : périmètre respecté, tests verts. Elle ne dit pas si le changement est souhaitable : cette décision reste à une personne.',
      },
    ],
    recruiter: [
      "Encadrer des agents d'IA sur une vraie base de code : périmètre fermé, contrôles en CI, journal horodaté",
      "Prouver ce que vaut un test : 7 fautes plantées, aucune ne passe",
      'Garder la main : lire le plan, choisir les scénarios, décider de la fusion',
    ],
    client: [
      "Introduire des agents d'IA dans vos tests Playwright, avec des garde-fous vérifiés en CI",
      'Savoir ce que valent vos tests : les éprouver par des fautes plantées, une à la fois',
    ],
    cta: "Des agents d'IA sur vos tests ?",
    glossary: [
      {
        term: 'Garde-fou',
        definition:
          "Un contrôle automatique que l'agent ne peut pas contourner : ici, un script de périmètre et un rapporteur de tests.",
      },
      {
        term: 'Faute plantée',
        definition:
          "Une erreur introduite exprès dans le code, pour vérifier qu'un test la détecte. Si le test reste vert, il ne protège rien.",
      },
      {
        term: 'Branche témoin',
        definition: "Une branche créée pour échouer : elle prouve que le contrôle refuse bien ce qu'il doit refuser.",
      },
      {
        term: 'Page Object',
        definition: 'Une classe qui décrit un écran et ses actions : les tests disent quoi faire, elle sait où cliquer.',
      },
    ],
  },
  'contract-reader': {
    audience:
      'Les personnes qui doivent comprendre un contrat sans être juristes, et le présenter en comité.',
    before: "Relire un contrat pour en extraire l'essentiel prend du temps et demande une expertise juridique.",
    after:
      'Contract Reader en tire une synthèse structurée en quelques secondes (parties, obligations, finances, risques, RGPD) et un rapport PDF prêt pour un comité.',
    context:
      "Mon prototype d'IA appliquée. Il montre ce que je sais construire autour d'un modèle de langage, et dit ce qui lui manque encore pour la production.",
    steps: [
      {
        icon: 'upload',
        title: 'Déposer le contrat',
        text: 'Glisser-déposer un PDF, y compris depuis Safari et iOS.',
      },
      {
        icon: 'text',
        title: 'Extraire le texte',
        text: 'Le serveur lit le PDF page par page ; un document sans texte exploitable est refusé.',
      },
      {
        icon: 'sparkles',
        title: "Analyser avec l'IA",
        text: "GPT-4o-mini remplit un schéma de réponse strict, avec une consigne : ne jamais inventer, laisser vide si l'information manque.",
      },
      {
        icon: 'search',
        title: 'Lire la synthèse',
        text: 'Résumé, parties, obligations de chacun, clauses financières, gouvernance, risques et informations manquantes.',
      },
      {
        icon: 'report',
        title: 'Télécharger le rapport',
        text: "Un PDF généré côté serveur, avec un avertissement : ce n'est pas un conseil juridique.",
      },
    ],
    decisions: [
      {
        choice: 'Un schéma de réponse strict',
        why: "Le modèle remplit des champs définis au lieu d'écrire librement : ce qu'il ne trouve pas reste vide plutôt qu'inventé.",
      },
      {
        choice: 'Les données sensibles masquées',
        why: 'IBAN, adresses e-mail et numéros de téléphone sont remplacés par « ***MASQUÉ*** » dans la synthèse.',
      },
      {
        choice: 'Aucune base de données',
        why: "L'analyse est calculée à la demande et ne vit qu'en mémoire : rien n'est enregistré dans une base.",
      },
    ],
    recruiter: [
      'Intégrer un modèle de langage dans un produit : consignes, schéma de sortie, garde-fous',
      'Livrer un front-end et un back-end : Next.js sur Vercel, FastAPI sur Render',
      "Dire ce qui manque : ni tests automatisés ni CI aujourd'hui, et le plan pour y remédier",
    ],
    client: [
      "Construire la stratégie de test d'une fonctionnalité d'IA : cas d'essai, résultats attendus, non-régression",
      "Faire passer un prototype en production : tests d'API, parcours E2E, CI",
    ],
    cta: "Un prototype d'IA à fiabiliser ?",
    glossary: [
      {
        term: 'Modèle de langage',
        definition: "Une IA qui lit et rédige du texte ; ici, GPT-4o-mini d'OpenAI.",
      },
      {
        term: 'Schéma de réponse',
        definition: 'La liste des champs attendus et de leur format, que le modèle doit respecter.',
      },
      {
        term: 'RGPD',
        definition: 'Le règlement européen sur les données personnelles ; la synthèse lui consacre une rubrique.',
      },
    ],
  },
};
