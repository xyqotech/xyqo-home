import type { ArchitectureFlow, ProjectSlug } from './types';
import { flowLayouts } from './flow-layouts';

/**
 * Textes des schémas d'architecture animés, en français. Chaque fait vient du dépôt du produit ou de sa fiche ;
 * on montre des rôles et des flux, jamais de code, de règle métier, de nom de client ni de réglage de sécurité.
 */
export const flowsFr: Record<ProjectSlug, ArchitectureFlow> = {
  senbimo: {
    layout: flowLayouts.senbimo,
    text: {
      summary:
        'Architecture de SenBimo : trois publics, des pages et un back-office, une API seule à parler à la base, et quatre services autour.',
      frame: 'SenBimo · Next.js sur Vercel, Paris',
      nodes: {
        courte: {
          title: 'Courte durée',
          subtitle: 'Voyageurs, hôtes',
          role: 'Les voyageurs réservent un séjour ; les hôtes publient leurs annonces et confirment les demandes.',
          tested: "Parcours E2E du voyageur et de l'hôte, avec et sans JavaScript.",
        },
        longue: {
          title: 'Longue durée',
          subtitle: 'Gestion locative',
          role: 'Les propriétaires confient un bien ; les locataires candidatent, puis signent leur bail en ligne.',
          tested: 'Un parcours E2E joue tout le tunnel avec ses quatre acteurs, chacun dans son navigateur.',
        },
        equipe: {
          title: 'Équipe',
          subtitle: 'Exploitation',
          role: "L'équipe SenBimo pilote la plateforme depuis le back-office et reçoit les alertes.",
          tested: "Double authentification, éprouvée par les parcours E2E de l'équipe.",
        },
        pages: {
          title: 'Pages et espaces',
          subtitle: 'Réservation, mandat, bail',
          role: 'Ce que voient les utilisateurs : recherche, réservation, espaces sans mot de passe, messagerie qui masque les coordonnées.',
          tested: '20 parcours E2E Playwright, sur mobile 360 px et au clavier.',
        },
        backoffice: {
          title: 'Back-office',
          subtitle: 'Réglages, suivi',
          role: 'Réglages et interrupteurs modifiables sans redéployer, et un cockpit de suivi.',
          tested: "Deux parcours E2E dédiés : le cockpit et la console de l'équipe.",
        },
        api: {
          title: 'API',
          subtitle: 'Seule porte vers la base',
          role: "Le seul composant autorisé à parler à la base. Chaque demande y est contrôlée avant d'aller plus loin.",
          tested: "217 fichiers Vitest, dont 52 tests d'intégration sur une vraie base.",
        },
        base: {
          title: 'Base Postgres · Supabase',
          subtitle: 'Statuts et journaux en ajout seul',
          role: 'Les changements de statut passent par des moteurs dans la base. Les journaux sont en ajout seul : on ajoute, on ne réécrit jamais.',
          tested: "42 fichiers pgTAP : structure, transitions, immutabilité, droits d'accès.",
        },
        ytosign: {
          title: 'Ytosign',
          subtitle: 'Signature',
          role: 'Le service de signature électronique, conçu lui aussi par Bassirou.',
          tested: 'En test, une doublure de Ytosign joue la signature.',
        },
        email: {
          title: 'E-mail',
          subtitle: "File d'envoi",
          role: "Les e-mails partent d'une file d'envoi, relevée régulièrement, avec un secours dans la base.",
          tested: 'Tâches planifiées testées par pgTAP.',
        },
        calendriers: {
          title: 'Calendriers',
          subtitle: 'iCal, 30 min',
          role: "Les calendriers que l'hôte tient sur d'autres sites, relus toutes les 30 minutes.",
          tested: 'Lecture iCal testée par Vitest, horizon du calendrier par pgTAP.',
        },
        surveillance: {
          title: 'Surveillance',
          subtitle: 'Chaque heure',
          role: 'Le contrôle de santé horaire, et son secours si lui-même se tait.',
          tested: 'La route de santé a ses tests Vitest ; la santé de la plateforme, ses tests pgTAP.',
        },
      },
      scenarios: [
        {
          title: 'Réserver un séjour',
          states: ['Envoyée', "En attente de l'hôte", 'Confirmée', 'Code envoyé'],
          steps: [
            {
              token: 'Demande',
              text: 'Le voyageur choisit ses dates et envoie une demande de réservation.',
              detail: 'Le formulaire marche aussi sans JavaScript.',
            },
            {
              text: "La page transmet la demande. Pas de mot de passe à créer : l'espace client s'ouvrira avec un code.",
              detail: 'Next.js 16 sur Vercel, région Paris.',
            },
            {
              text: "L'API contrôle la demande. Elle seule a le droit d'écrire dans la base.",
              detail: 'Limitation de débit et captcha contre les abus.',
            },
            {
              text: "Un moteur dans la base enregistre la demande, et l'événement entre dans un journal qu'on ne réécrit jamais.",
              detail: 'Moteurs SQL ; journal events en ajout seul.',
            },
            {
              text: "L'hôte confirme depuis son espace : le moteur fait passer la réservation à « confirmée ».",
              detail: 'Un statut change toujours par le moteur, jamais par une écriture directe.',
            },
            {
              token: 'Code',
              text: "Un e-mail part par la file d'envoi : le voyageur y trouve un code pour retrouver sa réservation.",
              detail: 'La file est relevée par une tâche planifiée, avec un secours dans la base.',
            },
          ],
        },
        {
          title: 'Signer un bail',
          states: ['Prêt', 'Envoyé', 'Signé', 'Bail signé'],
          steps: [
            {
              token: 'Bail',
              text: "Le mandat est signé et le locataire retenu : l'équipe prépare le bail.",
              detail: 'Tout le tunnel est joué en E2E par ses quatre acteurs.',
            },
            {
              text: "Depuis le back-office, l'équipe envoie le bail à la signature.",
              detail: 'Le back-office a ses propres parcours E2E.',
            },
            { text: "L'API prépare l'envoi vers Ytosign.", detail: "Appel à l'API de Ytosign." },
            {
              text: 'Le bail part chez Ytosign, qui invite chaque signataire.',
              detail: "Ytosign, l'autre produit présenté sur ce site.",
            },
            {
              text: 'Chaque partie signe en ligne, sur Ytosign.',
              detail: 'En test, une doublure de Ytosign joue cette étape.',
            },
            {
              token: 'Avis',
              text: "Ytosign prévient SenBimo. L'API vérifie que l'avis vient bien de Ytosign, le range, puis le traite.",
              detail: "Avis signé ; s'il se perd, un rattrapage horaire le reprend.",
            },
            {
              token: 'Bail',
              text: 'Le bail passe seul à « Bail signé », et le changement est journalisé.',
              detail: 'Transition faite par le moteur de la base.',
            },
          ],
        },
        {
          title: 'Synchroniser un calendrier',
          states: ['À relire', 'À jour'],
          steps: [
            {
              token: 'Dates',
              text: "Toutes les 30 minutes, une tâche planifiée relit les calendriers que l'hôte tient sur d'autres sites.",
              detail: 'Tâche planifiée sur Vercel.',
            },
            {
              text: "La tâche doit prouver qui elle est avant d'écrire quoi que ce soit.",
              detail: 'Route de tâche authentifiée.',
            },
            { text: 'Les disponibilités sont mises à jour dans la base.', detail: "Écriture par l'API, comme toujours." },
            {
              text: "Les voyageurs voient des disponibilités à jour sur l'annonce.",
              detail: 'Lecture iCal testée par Vitest.',
            },
          ],
        },
        {
          title: 'Surveiller la plateforme',
          states: ['Lancé', 'Noté', 'Alerte', 'Relancé'],
          steps: [
            {
              token: 'Contrôle',
              text: 'Chaque heure, une tâche planifiée lance le contrôle de santé.',
              detail: 'Tâche planifiée sur Vercel.',
            },
            {
              text: "L'API vérifie toute la chaîne : configuration, accès à la base, réglages.",
              detail: 'La route de santé a ses tests.',
            },
            { text: 'Chaque passage est noté dans le journal de la base.', detail: 'Journal events en ajout seul.' },
            {
              token: 'Alerte',
              text: "Si un maillon ne répond pas, le contrôle échoue et l'équipe est alertée.",
              detail: 'Variante : ce qui se passe en cas de panne.',
            },
            {
              token: 'Relance',
              text: 'Et si la tâche planifiée elle-même se tait, la base le remarque et relance le contrôle.',
              detail: 'Secours par pg_cron, qui surveille le silence du contrôle horaire.',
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
        "Architecture de Ytosign : l'expéditeur, le signataire et l'e-mail autour d'un seul serveur, qui garde les documents, le journal et le sceau.",
      frame: 'Le serveur de Ytosign · un seul processus Node',
      nodes: {
        expediteur: {
          title: 'Expéditeur',
          subtitle: 'Avec un compte',
          role: 'Il dépose le PDF, place les cases de signature et envoie la demande.',
          tested: 'Parcours E2E : un envoi incomplet est refusé, un PDF non valide aussi.',
        },
        email: {
          title: 'E-mail',
          subtitle: 'Liens, codes, PDF',
          role: 'Porte les invitations, les codes à usage unique et le PDF final.',
          tested: 'En E2E, une boîte de réception de test lit les vrais messages.',
        },
        signataire: {
          title: 'Signataire',
          subtitle: 'Sans compte',
          role: 'Il signe depuis son téléphone, avec un lien et un code, sans créer de compte.',
          tested: 'Cérémonie jouée en E2E sur Pixel 7.',
        },
        editeur: {
          title: 'Éditeur',
          subtitle: 'PDF et cases',
          role: 'Dépôt du PDF et placement des cases de signature, à la souris ou au clavier.',
          tested: 'Une case déplacée au clavier, vérifiée en E2E.',
        },
        application: {
          title: 'Application',
          subtitle: 'Contrôles, envois',
          role: 'Le cœur de Ytosign : il vérifie chaque demande et orchestre les envois.',
          tested: '32 fichiers Vitest, chacun sur une base PostgreSQL jetable.',
        },
        ceremonie: {
          title: 'Cérémonie',
          subtitle: 'Lien, code, accord',
          role: 'Le moment de la signature : lien ouvert, code vérifié, accord donné, puis signature ou refus.',
          tested: 'Tests des codes : jamais dans le journal, verrou après des échecs, expiration.',
        },
        stockage: {
          title: 'Stockage',
          subtitle: 'PostgreSQL, disque',
          role: 'Les données dans PostgreSQL, les documents sur le disque du serveur.',
          tested: 'Démarrage de la base et stockage des fichiers testés.',
        },
        journal: {
          title: "Journal d'audit",
          subtitle: 'Chaîné, ajout seul',
          role: "Chaque événement porte l'empreinte du précédent : un trou ou une retouche se voit.",
          tested: 'Tests : chaîne vérifiée, modification et suppression refusées par la base.',
        },
        scelleur: {
          title: 'Scelleur PDF',
          subtitle: 'Sceau, certificat',
          role: 'Ajoute un certificat de preuve au PDF, puis le scelle.',
          tested: 'Octet modifié, contenu ajouté, faux sceau : chaque cas est détecté par un test.',
        },
        verification: {
          title: 'Vérification',
          subtitle: 'Page publique',
          role: "Une page publique où n'importe qui contrôle un PDF, sans qu'il soit conservé.",
          tested: 'En E2E : un PDF modifié est détecté, un PDF inconnu est signalé.',
        },
      },
      scenarios: [
        {
          title: 'Envoyer un document',
          states: ['Brouillon', 'Vérifié', 'Envoyé'],
          steps: [
            {
              token: 'Document',
              text: "L'expéditeur dépose un PDF et choisit qui doit signer, approuver ou recevoir une copie.",
              detail: 'Des limites de destinataires et de cases, côté serveur.',
            },
            {
              text: 'Il place les cases de signature sur les pages, à la souris ou au clavier.',
              detail: "Un signataire sans case bloque l'envoi.",
            },
            {
              text: "L'application vérifie que la demande est complète avant de l'envoyer.",
              detail: 'Une demande incomplète est refusée, avec la raison.',
            },
            {
              text: "Le PDF reste sur le serveur de Ytosign, et l'envoi entre dans un journal qu'on ne peut plus modifier.",
              detail: "Chaque événement porte l'empreinte du précédent.",
            },
            {
              token: 'Lien',
              text: "L'application envoie à chaque signataire un lien personnel.",
              detail: 'Un lien par personne, sans compte à créer.',
            },
            { text: 'Le signataire reçoit son lien par e-mail.', detail: 'Le lien seul ne suffit pas : un code suivra.' },
          ],
        },
        {
          title: 'Signer sur un téléphone',
          states: ['Lien ouvert', 'Code vérifié', 'Signé'],
          steps: [
            {
              token: 'Lien',
              text: 'Le signataire ouvre son lien sur son téléphone, sans créer de compte.',
              detail: 'Testé en E2E sur Pixel 7.',
            },
            {
              text: "La cérémonie lui demande un code pour confirmer que c'est bien lui.",
              detail: 'Un code à usage unique.',
            },
            { token: 'Code', text: 'Le code part par e-mail.', detail: "Il n'est jamais écrit dans le journal." },
            {
              text: 'Le signataire le reçoit et le saisit.',
              detail: 'Après plusieurs codes faux, la cérémonie se verrouille.',
            },
            {
              token: 'Signature',
              text: 'Code vérifié : il donne son accord, puis dessine ou tape sa signature.',
              detail: "Sans accord, rien n'est signé.",
            },
            {
              text: 'Le geste rejoint le journal, qui refuse toute modification.',
              detail: 'Ajout seul : la base refuse modification et suppression.',
            },
          ],
        },
        {
          title: 'Sceller le PDF',
          states: ['Complet', 'Scellé', 'Envoyé à tous'],
          steps: [
            { token: 'PDF', text: 'Quand chacun a signé, la demande est terminée.', detail: 'Ordre séquentiel ou parallèle.' },
            { text: 'Le PDF passe au scelleur.', detail: 'Le scellement se fait sur le serveur de Ytosign.' },
            {
              text: 'Avant de sceller, il relit le journal : une chaîne rompue bloque tout.',
              detail: 'Le scellement est refusé si la chaîne est rompue.',
            },
            {
              text: 'Un certificat de preuve est ajouté, puis le PDF est scellé : toute retouche se verra.',
              detail: 'Sceau PKCS#7 ; un octet modifié est détecté.',
            },
            {
              text: 'Le PDF final est rangé sur le serveur, avec son empreinte.',
              detail: "L'empreinte sert ensuite à la vérification.",
            },
            { token: 'PDF scellé', text: 'Chacun reçoit le PDF scellé par e-mail.', detail: 'Envoyé à tous les participants.' },
          ],
        },
        {
          title: 'Vérifier un document',
          states: ['Déposé', 'Contrôlé', 'Verdict'],
          steps: [
            {
              token: 'PDF',
              text: "N'importe qui dépose un PDF, ou scanne le QR code de son certificat.",
              detail: 'Page publique, sans compte.',
            },
            { text: 'La page de vérification reçoit le fichier.', detail: "Le fichier n'est pas conservé." },
            {
              text: 'Le sceau est contrôlé : le moindre octet changé se voit.',
              detail: 'Signature du sceau et octets comparés.',
            },
            {
              text: 'Ytosign cherche si ce fichier exact a été scellé ici.',
              detail: "Recherche par l'empreinte du PDF final.",
            },
            {
              token: 'Verdict',
              text: 'Verdict : authentique, modifié ou inconnu.',
              detail: 'Les e-mails des participants restent masqués.',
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
        'Architecture de kalmqa-lab : un serveur sur Google Cloud fait tourner Ytosign derrière Caddy, sous la surveillance de Prometheus, avec des sauvegardes hors du serveur.',
      frame: 'Serveur GCP · Docker Compose',
      nodes: {
        visiteur: {
          title: 'Visiteur',
          subtitle: 'Navigateur ou API',
          role: 'Il ouvre ytosign.com ou appelle son API.',
          tested: 'Le scénario « la pile répond » joue cette visite en CI.',
        },
        github: {
          title: 'GitHub Actions',
          subtitle: 'CI et déploiement',
          role: 'Contrôle le dépôt, démarre la pile à chaque push, et déploie après approbation.',
          tested: 'Contrôles statiques : Terraform, ShellCheck, promtool, Compose.',
        },
        mainteneur: {
          title: 'Mainteneur',
          subtitle: 'Lance et approuve',
          role: "Il choisit la version, lance le déploiement, l'approuve et reçoit les alertes.",
          tested: 'Sans son approbation, le workflow ne déploie rien.',
        },
        caddy: {
          title: 'Caddy',
          subtitle: 'HTTPS automatique',
          role: 'Le proxy : il chiffre les échanges et renouvelle seul son certificat.',
          tested: 'Tests de fumée : certificat encore valable, HTTP redirigé vers HTTPS.',
        },
        ytosign: {
          title: 'Ytosign',
          subtitle: 'Image épinglée',
          role: "L'application de signature, publiée par sa propre CI.",
          tested: "Scénario E2E : un document envoyé par l'API est signé, scellé, puis relu.",
        },
        prometheus: {
          title: 'Prometheus',
          subtitle: 'Mesures et règles',
          role: "Relève les mesures et évalue les règles d'alerte.",
          tested: 'Configuration vérifiée par promtool en CI ; cibles et règles contrôlées par un scénario.',
        },
        postgres: {
          title: 'PostgreSQL',
          subtitle: 'Base de Ytosign',
          role: 'Garde les données de Ytosign.',
          tested: 'Scénario E2E : la base est arrêtée, puis relancée.',
        },
        alertmanager: {
          title: 'Alertmanager',
          subtitle: 'Regroupe, prévient',
          role: "Regroupe les alertes et prévient par e-mail, à l'ouverture puis à la résolution.",
          tested: "E-mails d'essai reçus en production.",
        },
        sonde: {
          title: 'Sonde Google',
          subtitle: 'Toutes les 5 min',
          role: "Visite le site depuis l'extérieur et prévient si la visite échoue.",
          tested: 'Vérifiée en production uniquement.',
        },
        sauvegardes: {
          title: 'Sauvegardes',
          subtitle: 'Hors du serveur',
          role: "Reçoit l'archive de chaque nuit, gardée 30 jours. Le serveur peut y déposer, mais ni relire ni effacer.",
          tested: 'Trois contrôles par sauvegarde ; restauration validée en production.',
        },
      },
      scenarios: [
        {
          title: 'Une visite en HTTPS',
          states: ['Envoyée', 'Chiffrée', 'Traitée'],
          steps: [
            { token: 'Requête', text: 'Un visiteur ouvre ytosign.com.', detail: "Navigateur ou client de l'API." },
            {
              text: 'Caddy reçoit la demande chiffrée et gère seul son certificat.',
              detail: "Certificat Let's Encrypt renouvelé sans intervention.",
            },
            {
              text: 'Caddy passe la demande à Ytosign, qui la traite.',
              detail: 'Depuis Internet, seuls les ports 80 et 443 répondent.',
            },
            { text: 'Ytosign lit ou écrit ses données dans PostgreSQL.', detail: 'La même pile Docker Compose.' },
            {
              token: 'Visite',
              text: "Toutes les 5 minutes, une sonde Google refait cette visite depuis l'extérieur.",
              detail: 'Si la visite échoue, un e-mail part, même si le serveur est éteint.',
            },
          ],
        },
        {
          title: 'Déployer sur approbation',
          states: ['Proposée', 'Approuvée', 'En ligne'],
          steps: [
            {
              token: 'Version',
              text: 'Le mainteneur choisit la nouvelle version de Ytosign dans un commit relu.',
              detail: "Une étiquette d'image épinglée.",
            },
            {
              text: 'Il lance le workflow « Déployer » ; GitHub attend.',
              detail: 'Simuler, déployer ou revenir en arrière.',
            },
            {
              text: 'Une personne désignée doit approuver avant que rien ne bouge.',
              detail: 'Environnement « production » protégé.',
            },
            {
              text: 'GitHub entre sur le serveur sans clé stockée ; le script sauvegarde, puis met à jour.',
              detail: 'Identité fédérée, limitée à ce dépôt.',
            },
            {
              text: 'Les tests de fumée confirment que le site répond et que la supervision est revenue.',
              detail: 'Revenir en arrière reste une décision humaine.',
            },
          ],
        },
        {
          title: "La base tombe, l'alerte part",
          states: ['Panne', 'Alerte', 'E-mail reçu'],
          steps: [
            {
              token: 'Panne',
              text: "La base de données s'arrête.",
              detail: 'Rejoué en CI : base arrêtée, puis relancée.',
            },
            {
              token: 'Mesure',
              text: "Prometheus s'en aperçoit à sa relève suivante.",
              detail: 'Mesures relevées toutes les 15 secondes.',
            },
            { token: 'Alerte', text: "Une règle d'alerte se déclenche.", detail: 'Règle « base injoignable ».' },
            {
              text: 'Alertmanager regroupe : une seule alerte, pas une avalanche.',
              detail: "L'alerte de Ytosign est mise en sourdine pendant ce temps.",
            },
            {
              token: 'E-mail',
              text: 'Le mainteneur reçoit un e-mail, puis un second quand tout revient.',
              detail: "En production, un arrêt de l'application a donné l'alerte en 79 secondes.",
            },
          ],
        },
        {
          title: 'La sauvegarde de la nuit',
          states: ['Copiée', 'Vérifiée', 'Hors serveur'],
          steps: [
            {
              token: 'Archive',
              text: 'Chaque nuit, la base et les documents de Ytosign sont copiés dans une archive.',
              detail: 'Lancée par un minuteur du serveur.',
            },
            {
              text: "L'archive est relue avant de partir : trois contrôles.",
              detail: "Une restauration d'essai a son script dédié.",
            },
            {
              text: "L'archive part hors du serveur, où elle reste 30 jours.",
              detail: 'Le serveur peut déposer, mais ni relire ni effacer.',
            },
            {
              text: 'Si une sauvegarde manque, une alerte se déclenche.',
              detail: 'Deux règles surveillent les sauvegardes.',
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
        "Architecture de QA360 : chez l'équipe, la CI scelle les résultats de tests en une preuve signée ; chez le tiers, cette preuve se vérifie hors ligne.",
      frame: "Chez l'équipe",
      nodes: {
        ci: {
          title: 'Votre CI',
          subtitle: 'GitHub Actions…',
          role: 'Lance qa360 devant sa commande de tests habituelle.',
          tested: 'Un test de fumée du CLI tourne à chaque CI.',
        },
        run: {
          title: 'qa360 run',
          subtitle: 'Gates ou vos tests',
          role: 'Exécute les contrôles ou votre suite existante, lit le rapport, produit la preuve.',
          tested: '235 fichiers Vitest, dont 170 pour le cœur et 43 pour le CLI.',
        },
        suite: {
          title: 'Vos tests',
          subtitle: 'Playwright, Vitest…',
          role: "Votre suite existante, qu'on ne réécrit pas.",
          tested: 'Testé de bout en bout : un outil absent ou un rapport manquant donnent inconclusive.',
        },
        cles: {
          title: 'Clés Ed25519',
          subtitle: 'Signer, vérifier',
          role: 'La clé privée signe ; la clé publique suffit pour vérifier.',
          tested: 'Signature et ancre de confiance ont leurs propres tests.',
        },
        preuve: {
          title: 'Preuve JSON',
          subtitle: 'Verdict, périmètre',
          role: 'Un fichier signé : verdict, liste exacte des tests, points non décidés.',
          tested: 'Aller-retour et schéma de la preuve testés.',
        },
        tiers: {
          title: 'Tiers',
          subtitle: 'Client, auditeur',
          role: 'Reçoit la preuve sans accès au dépôt.',
          tested: 'Sans objet.',
        },
        verify: {
          title: 'qa360 verify',
          subtitle: 'Hors ligne',
          role: 'Contrôle la signature, le schéma et le périmètre, sans réseau.',
          tested: 'Une preuve retouchée est détectée par les tests du vérificateur.',
        },
        page: {
          title: 'Page autonome',
          subtitle: 'Dans le navigateur',
          role: 'Une page HTML qui vérifie la preuve hors ligne, sans rien installer.',
          tested: '17 specs Playwright sur 3 navigateurs : zéro requête réseau.',
        },
      },
      scenarios: [
        {
          title: 'Une CI scelle sa preuve',
          states: ['Lancés', 'Listés', 'Signés'],
          steps: [
            {
              token: 'Tests',
              text: 'Votre CI lance qa360 devant sa commande de tests habituelle.',
              detail: 'qa360 run -- npx playwright test',
            },
            {
              text: 'qa360 démarre vos tests tels quels, sans rien réécrire.',
              detail: "Il demande le rapport JSON de l'outil reconnu.",
            },
            { text: 'Vos tests tournent et écrivent leur rapport.', detail: 'Playwright, Vitest, Jest ou JUnit.' },
            {
              token: 'Rapport',
              text: 'qa360 retient la liste exacte des tests, pas seulement leur nombre.',
              detail: 'Un test disparu ne passera pas inaperçu.',
            },
            { token: 'Signature', text: "Le résultat est signé avec la clé de l'équipe.", detail: 'Signature Ed25519.' },
            {
              token: 'Preuve',
              text: 'Il devient un fichier signé : verdict, tests exécutés, points non décidés.',
              detail: 'Trois verdicts : pass, fail, inconclusive.',
            },
          ],
        },
        {
          title: 'Vérifier hors ligne',
          states: ['Reçue', 'Contrôlée', 'Vérifiée'],
          steps: [
            {
              token: 'Preuve',
              text: "La preuve est un simple fichier, qu'on peut transmettre.",
              detail: 'Le JSON et la clé publique suffisent.',
            },
            { text: 'Le client la reçoit, sans accès au projet.', detail: "Aucun accès au dépôt n'est nécessaire." },
            {
              text: 'Il la contrôle sur sa machine, sans réseau : signature, schéma, périmètre.',
              detail: 'qa360 verify, hors ligne.',
            },
            {
              token: 'Verdict',
              text: "Il lit le verdict, sûr qu'il vient de la bonne clé.",
              detail: "Le verdict n'est cru que si la clé correspond.",
            },
            {
              token: 'Preuve',
              text: 'Sans terminal, la page autonome fait la même vérification dans le navigateur.',
              detail: 'Zéro requête réseau, vérifié sur 3 navigateurs.',
            },
          ],
        },
        {
          title: 'Une preuve altérée',
          states: ['Intacte', 'Altérée', 'Rejetée'],
          steps: [
            { token: 'Preuve', text: "Une preuve sort de l'équipe, intacte.", detail: 'Un fichier signé.' },
            { text: 'En chemin, un seul caractère est modifié.', detail: 'Un caractère suffit.' },
            {
              text: 'Le contrôle échoue : la signature ne correspond plus.',
              detail: 'La preuve retouchée est détectée.',
            },
            {
              token: 'FAIL',
              text: "Le client voit FAIL : il sait qu'il ne peut pas croire cette preuve.",
              detail: "Le verdict annoncé n'est pas repris.",
            },
          ],
        },
        {
          title: 'Un verdict inconclusive',
          states: ['Lancés', 'Indécidable', 'Inconclusive'],
          steps: [
            { token: 'Tests', text: 'La CI lance ses tests avec qa360.', detail: 'qa360 run -- <commande>' },
            { text: 'qa360 démarre la commande.', detail: "Comme d'habitude." },
            { text: "L'outil est absent, ou n'écrit aucun rapport.", detail: 'Outil indisponible ou rapport manquant.' },
            {
              token: 'Doute',
              text: "Personne n'est accusé : qa360 dit qu'il ne peut pas trancher.",
              detail: 'Jamais un succès par défaut.',
            },
            {
              token: 'Preuve',
              text: "La preuve est signée quand même : inconclusive n'est ni un succès ni un échec.",
              detail: 'Le doute est écrit dans la preuve.',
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
        "Architecture de Contract Reader : la page envoie le contrat à un back-end FastAPI, qui en extrait le texte, le fait analyser par un modèle d'IA et produit un rapport PDF.",
      frame: 'Back-end · FastAPI sur Render',
      nodes: {
        visiteur: {
          title: 'Visiteur',
          subtitle: 'Dépose un PDF',
          role: 'La personne qui veut comprendre un contrat.',
          tested: 'Sans objet.',
        },
        interface: {
          title: 'Interface',
          subtitle: 'Next.js sur Vercel',
          role: "Reçoit le fichier, vérifie que c'est un PDF, affiche la progression et les erreurs.",
          tested: 'Pas encore de test automatisé.',
        },
        api: {
          title: 'API',
          subtitle: 'FastAPI sur Render',
          role: "Reçoit le PDF et orchestre l'analyse.",
          tested: "Scripts d'intégration lancés à la main ; pas encore de test automatisé.",
        },
        extraction: {
          title: 'Extraction',
          subtitle: 'Texte page par page',
          role: 'Lit le texte du PDF ; un document sans texte exploitable est refusé.',
          tested: 'Pas encore de test automatisé.',
        },
        ia: {
          title: "Modèle d'IA",
          subtitle: 'gpt-4o-mini',
          role: 'Remplit une fiche structurée à partir du texte du contrat.',
          tested: 'Pas encore de test automatisé de ses réponses.',
        },
        rapport: {
          title: 'Rapport PDF',
          subtitle: 'Fait par le serveur',
          role: "Compose un rapport PDF à partir de l'analyse.",
          tested: 'Vérifié à la main seulement.',
        },
        memoire: {
          title: 'Mémoire',
          subtitle: 'Pour la session',
          role: "Garde l'analyse et le rapport le temps de la session ; aucune base de données.",
          tested: 'Pas encore de test automatisé.',
        },
      },
      scenarios: [
        {
          title: 'Analyser un contrat',
          states: ['Contrat', 'Texte', 'Analyse', 'Rapport'],
          steps: [
            {
              token: 'Contrat',
              text: 'Vous déposez un contrat en PDF sur la page.',
              detail: 'Glisser-déposer, compatible Safari et iOS.',
            },
            {
              text: "La page vérifie que c'est bien un PDF, puis l'envoie au serveur.",
              detail: 'Envoi en multipart.',
            },
            { text: "Le serveur reçoit le fichier et lance l'analyse.", detail: 'FastAPI, hébergé sur Render.' },
            {
              token: 'Texte',
              text: 'Il lit le PDF page par page et en sort le texte.',
              detail: 'Un document sans texte exploitable est refusé.',
            },
            {
              token: 'Analyse',
              text: "Le modèle d'IA remplit une fiche : parties, obligations, montants, risques, RGPD.",
              detail: 'gpt-4o-mini, réponse au format imposé.',
            },
            {
              token: 'Rapport',
              text: "Le serveur compose un rapport PDF à partir de l'analyse.",
              detail: 'Généré côté serveur.',
            },
            {
              text: 'Le rapport est gardé en mémoire le temps de la session, sans base de données.',
              detail: "Rien n'est stocké durablement.",
            },
            {
              text: "La synthèse s'affiche, et vous téléchargez le rapport.",
              detail: 'Le rapport est lu en mémoire, puis téléchargé.',
            },
          ],
        },
        {
          title: 'Un fichier invalide',
          states: ['Déposé', 'Refusé'],
          steps: [
            {
              token: 'Fichier',
              text: "Vous déposez un fichier qui n'est pas un vrai PDF.",
              detail: 'Par exemple, un fichier renommé en .pdf.',
            },
            { text: 'La page vérifie le type du fichier.', detail: "Contrôle du type et de l'extension." },
            { text: "S'il passe, le serveur tente de le lire.", detail: 'Le serveur ne fait pas confiance à la page.' },
            {
              token: 'Refusé',
              text: 'Illisible ou sans texte : le serveur le rejette.',
              detail: "Une réponse d'erreur, sans analyse ni coût.",
            },
            { text: "Un message d'erreur clair s'affiche.", detail: "Aucun appel au modèle d'IA." },
          ],
        },
        {
          title: 'La démo en pause',
          states: ['Envoyé', 'Sans réponse'],
          steps: [
            {
              token: 'Contrat',
              text: 'Vous lancez une analyse pendant que la démo est en pause.',
              detail: "Un bandeau l'annonce sur la page.",
            },
            { text: 'La page tente de joindre le serveur.', detail: 'Avec un délai maximal.' },
            {
              token: 'Échec',
              text: 'Le serveur hébergé est suspendu : personne ne répond.',
              detail: 'Le back-end est en pause.',
            },
            {
              text: "La page affiche une erreur claire au lieu d'attendre sans fin.",
              detail: 'Le message dit que le serveur est injoignable.',
            },
          ],
        },
      ],
    },
  },
};
