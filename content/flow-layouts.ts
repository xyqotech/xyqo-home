import type { FlowLayout, ProjectSlug } from './types';

/**
 * Géométrie des schémas d'architecture animés, commune au français et à l'anglais (repère de 680 de large).
 * Colonnes de 150 de large aux x = 30, 260 et 490 : leurs intervalles (x = 220 et 450) accueillent l'objet à l'arrêt.
 * Chaque étape donne le bloc où arrive l'objet et les points qu'il suit depuis son arrêt précédent ; le dernier point
 * est le nouvel arrêt. Les textes sont dans flows.fr.ts et flows.en.ts, étape pour étape.
 */
export const flowLayouts = {
  senbimo: {
    height: 530,
    frame: { x: 40, y: 120, w: 480, h: 290, labelX: 508, labelY: 396 },
    boxes: [
      { id: 'courte', x: 40, y: 20, w: 152, h: 56, tone: 'people' },
      { id: 'longue', x: 204, y: 20, w: 152, h: 56, tone: 'people' },
      { id: 'equipe', x: 368, y: 20, w: 152, h: 56, tone: 'people' },
      { id: 'pages', x: 60, y: 170, w: 280, h: 56, tone: 'app' },
      { id: 'backoffice', x: 360, y: 170, w: 140, h: 56, tone: 'app' },
      { id: 'api', x: 60, y: 290, w: 440, h: 56, tone: 'app' },
      { id: 'base', x: 150, y: 450, w: 260, h: 56, tone: 'data' },
      { id: 'ytosign', x: 560, y: 120, w: 112, h: 56, tone: 'external' },
      { id: 'email', x: 560, y: 200, w: 112, h: 56, tone: 'external' },
      { id: 'calendriers', x: 560, y: 280, w: 112, h: 56, tone: 'external' },
      { id: 'surveillance', x: 560, y: 360, w: 112, h: 56, tone: 'external' },
    ],
    edges: [
      { d: 'M116 76 V168' },
      { d: 'M280 76 V168' },
      { d: 'M444 76 V168' },
      { d: 'M200 228 V288', start: true },
      { d: 'M430 226 V288' },
      { d: 'M200 348 V448', start: true },
      { d: 'M500 318 H536 M536 148 V388 M536 148 H558 M536 228 H558 M536 308 H558 M536 388 H558', end: false },
    ],
    scenarios: [
      {
        id: 'sejour',
        birth: [116, 98],
        steps: [
          { at: 'courte', via: [], state: 0 },
          { at: 'pages', via: [[116, 148]] },
          { at: 'api', via: [[116, 198], [200, 198], [200, 270]] },
          { at: 'base', via: [[200, 318], [200, 430]], state: 1 },
          { at: 'base', also: ['courte', 'pages', 'api'], via: [], state: 2 },
          { at: 'email', via: [[200, 370], [200, 318], [500, 318], [536, 318], [536, 188]], state: 3 },
        ],
      },
      {
        id: 'bail',
        birth: [444, 98],
        steps: [
          { at: 'equipe', also: ['longue'], via: [], state: 0 },
          { at: 'backoffice', via: [[444, 148]] },
          { at: 'api', via: [[444, 198], [430, 198], [430, 270]] },
          { at: 'ytosign', via: [[430, 318], [500, 318], [536, 318], [536, 108]], state: 1 },
          { at: 'ytosign', also: ['longue'], via: [], state: 2 },
          { at: 'api', via: [[536, 318], [468, 318]] },
          { at: 'base', via: [[200, 318], [200, 430]], state: 3 },
        ],
      },
      {
        id: 'calendrier',
        birth: [536, 268],
        steps: [
          { at: 'calendriers', via: [], state: 0 },
          { at: 'api', via: [[536, 318], [468, 318]] },
          { at: 'base', via: [[200, 318], [200, 430]], state: 1 },
          { at: 'pages', also: ['courte'], via: [[200, 370], [200, 318], [200, 248]] },
        ],
      },
      {
        id: 'sante',
        birth: [536, 348],
        steps: [
          { at: 'surveillance', via: [], state: 0 },
          { at: 'api', via: [[536, 318], [468, 318]] },
          { at: 'base', via: [[200, 318], [200, 430]], state: 1 },
          { at: 'api', also: ['equipe'], via: [[200, 370]], state: 2, alert: true },
          { at: 'api', also: ['base'], via: [[200, 430], [200, 370]], state: 3 },
        ],
      },
    ],
  },

  ytosign: {
    height: 500,
    frame: { x: 15, y: 110, w: 650, h: 370, labelX: 650, labelY: 466 },
    boxes: [
      { id: 'expediteur', x: 30, y: 20, w: 150, h: 56, tone: 'people' },
      { id: 'email', x: 260, y: 20, w: 150, h: 56, tone: 'external' },
      { id: 'signataire', x: 490, y: 20, w: 150, h: 56, tone: 'people' },
      { id: 'editeur', x: 30, y: 150, w: 150, h: 56, tone: 'app' },
      { id: 'application', x: 260, y: 150, w: 150, h: 56, tone: 'app' },
      { id: 'ceremonie', x: 490, y: 150, w: 150, h: 56, tone: 'app' },
      { id: 'stockage', x: 30, y: 270, w: 150, h: 56, tone: 'data' },
      { id: 'journal', x: 260, y: 270, w: 150, h: 56, tone: 'data' },
      { id: 'scelleur', x: 490, y: 270, w: 150, h: 56, tone: 'app' },
      { id: 'verification', x: 490, y: 390, w: 150, h: 56, tone: 'app' },
    ],
    edges: [
      { d: 'M105 76 V148' },
      { d: 'M260 48 H182' },
      { d: 'M410 48 H488' },
      { d: 'M565 76 V148' },
      { d: 'M180 178 H258' },
      { d: 'M410 178 H488', start: true },
      { d: 'M335 150 V78' },
      { d: 'M530 150 V112 H385 V78' },
      { d: 'M335 206 V238 H105 V268', start: true },
      { d: 'M335 206 V268' },
      { d: 'M565 206 V268' },
      { d: 'M410 298 H488' },
      { d: 'M565 326 V358 H105 V328' },
      { d: 'M640 62 H652 V370 H565 V388' },
      { d: 'M490 418 H105 V328', start: true },
    ],
    scenarios: [
      {
        id: 'envoyer',
        birth: [105, 93],
        steps: [
          { at: 'expediteur', via: [], state: 0 },
          { at: 'editeur', via: [[105, 130]] },
          { at: 'application', via: [[105, 178], [220, 178]], state: 1 },
          { at: 'journal', also: ['stockage'], via: [[335, 178], [335, 238]] },
          { at: 'email', via: [[335, 178], [335, 93]], state: 2 },
          { at: 'signataire', via: [[410, 48], [450, 48]] },
        ],
      },
      {
        id: 'signer',
        birth: [565, 93],
        steps: [
          { at: 'signataire', via: [], state: 0 },
          { at: 'ceremonie', via: [[565, 130]] },
          { at: 'email', via: [[530, 150], [530, 112], [385, 112], [385, 93]] },
          { at: 'signataire', via: [[410, 70], [450, 48]] },
          { at: 'ceremonie', via: [[565, 93], [565, 130]], state: 1 },
          { at: 'journal', via: [[565, 178], [450, 178], [335, 178], [335, 238]], state: 2 },
        ],
      },
      {
        id: 'sceller',
        birth: [565, 130],
        steps: [
          { at: 'ceremonie', via: [], state: 0 },
          { at: 'scelleur', via: [[565, 178], [565, 238]] },
          { at: 'scelleur', also: ['journal'], via: [] },
          { at: 'scelleur', via: [], state: 1 },
          { at: 'stockage', via: [[565, 298], [565, 358], [105, 358]] },
          {
            at: 'email',
            also: ['expediteur', 'signataire'],
            via: [[105, 238], [335, 238], [335, 178], [335, 93]],
            state: 2,
          },
        ],
      },
      {
        id: 'verifier',
        birth: [565, 93],
        steps: [
          { at: 'signataire', via: [], state: 0 },
          { at: 'verification', via: [[652, 62], [652, 370], [565, 370]] },
          { at: 'verification', via: [], state: 1 },
          { at: 'stockage', via: [[565, 418], [105, 418], [105, 370]] },
          { at: 'verification', via: [[105, 418], [450, 418]], state: 2 },
        ],
      },
    ],
  },

  'kalmqa-lab': {
    height: 476,
    frame: { x: 15, y: 110, w: 650, h: 260, labelX: 650, labelY: 352 },
    boxes: [
      { id: 'visiteur', x: 30, y: 20, w: 150, h: 56, tone: 'people' },
      { id: 'github', x: 260, y: 20, w: 150, h: 56, tone: 'external' },
      { id: 'mainteneur', x: 490, y: 20, w: 150, h: 56, tone: 'people' },
      { id: 'caddy', x: 30, y: 150, w: 150, h: 56, tone: 'app' },
      { id: 'ytosign', x: 260, y: 150, w: 150, h: 56, tone: 'app' },
      { id: 'prometheus', x: 490, y: 150, w: 150, h: 56, tone: 'app' },
      { id: 'postgres', x: 260, y: 270, w: 150, h: 56, tone: 'data' },
      { id: 'alertmanager', x: 490, y: 270, w: 150, h: 56, tone: 'app' },
      { id: 'sonde', x: 30, y: 400, w: 150, h: 56, tone: 'external' },
      { id: 'sauvegardes', x: 260, y: 400, w: 150, h: 56, tone: 'data' },
    ],
    edges: [
      { d: 'M105 76 V148' },
      { d: 'M180 178 H258' },
      { d: 'M335 206 V268' },
      { d: 'M490 178 H412' },
      { d: 'M520 206 V238 H385 V268' },
      { d: 'M565 206 V268' },
      { d: 'M640 298 H652 V48 H642' },
      { d: 'M490 48 H412', start: true },
      { d: 'M335 76 V148' },
      { d: 'M105 400 V208' },
      { d: 'M335 326 V398' },
    ],
    scenarios: [
      {
        id: 'visite',
        birth: [105, 93],
        steps: [
          { at: 'visiteur', via: [], state: 0 },
          { at: 'caddy', via: [[105, 130]], state: 1 },
          { at: 'ytosign', via: [[105, 178], [220, 178]], state: 2 },
          { at: 'postgres', via: [[335, 178], [335, 238]] },
          { at: 'sonde', also: ['caddy'], via: [[335, 178], [105, 178], [105, 385]] },
        ],
      },
      {
        id: 'deployer',
        birth: [565, 93],
        steps: [
          { at: 'mainteneur', via: [], state: 0 },
          { at: 'github', via: [[450, 48]] },
          { at: 'github', also: ['mainteneur'], via: [], state: 1 },
          { at: 'ytosign', via: [[335, 48], [335, 130]] },
          { at: 'ytosign', also: ['caddy', 'prometheus'], via: [], state: 2 },
        ],
      },
      {
        id: 'panne',
        birth: [335, 238],
        steps: [
          { at: 'postgres', via: [], state: 0, alert: true },
          { at: 'prometheus', via: [[385, 238], [565, 238]] },
          { at: 'prometheus', via: [], state: 1, alert: true },
          { at: 'alertmanager', via: [[565, 298], [450, 298]], alert: true },
          { at: 'mainteneur', via: [[565, 298], [652, 298], [652, 93], [565, 93]], state: 2 },
        ],
      },
      {
        id: 'sauvegarde',
        birth: [335, 238],
        steps: [
          { at: 'postgres', also: ['ytosign'], via: [], state: 0 },
          { at: 'postgres', via: [], state: 1 },
          { at: 'sauvegardes', via: [[335, 298], [335, 385]], state: 2 },
          { at: 'sauvegardes', also: ['prometheus', 'alertmanager'], via: [] },
        ],
      },
    ],
  },

  // Les trois agents dans le cadre ; au-dessus, ce qu'une personne lit et décide ; en dessous, ce sur quoi ils agissent.
  'agents-playwright': {
    height: 400,
    frame: { x: 15, y: 110, w: 650, h: 136, labelX: 640, labelY: 130 },
    boxes: [
      { id: 'plan', x: 30, y: 20, w: 150, h: 56, tone: 'data' },
      { id: 'mainteneur', x: 260, y: 20, w: 150, h: 56, tone: 'people' },
      { id: 'ci', x: 490, y: 20, w: 150, h: 56, tone: 'external' },
      { id: 'planificateur', x: 30, y: 150, w: 150, h: 56, tone: 'app' },
      { id: 'generateur', x: 260, y: 150, w: 150, h: 56, tone: 'app' },
      { id: 'reparateur', x: 490, y: 150, w: 150, h: 56, tone: 'app' },
      { id: 'ytosign', x: 30, y: 300, w: 150, h: 56, tone: 'external' },
      { id: 'tests', x: 260, y: 300, w: 150, h: 56, tone: 'data' },
      { id: 'code', x: 490, y: 300, w: 150, h: 56, tone: 'data' },
    ],
    edges: [
      { d: 'M290 76 V93 H140 V148' },
      { d: 'M105 206 V298', start: true },
      { d: 'M70 150 V78' },
      { d: 'M180 48 H258' },
      { d: 'M335 76 V148' },
      { d: 'M335 206 V298' },
      { d: 'M490 328 H412' },
      { d: 'M385 300 V272 H565 V208', start: true },
      { d: 'M335 356 V376 H652 V48 H642' },
      { d: 'M565 356 V376', end: false },
      { d: 'M490 48 H412' },
    ],
    scenarios: [
      {
        id: 'plan',
        birth: [290, 93],
        steps: [
          { at: 'mainteneur', via: [], state: 0 },
          { at: 'planificateur', via: [[140, 93], [140, 130]] },
          { at: 'ytosign', via: [[105, 178], [105, 272]] },
          { at: 'plan', via: [[105, 178], [105, 93]], state: 1 },
          { at: 'mainteneur', via: [[105, 48], [220, 48]], state: 2 },
          { at: 'generateur', via: [[335, 48], [335, 130]] },
          { at: 'tests', via: [[335, 178], [335, 272]], state: 3 },
        ],
      },
      {
        id: 'preuve',
        birth: [450, 328],
        steps: [
          { at: 'code', via: [], state: 0, alert: true },
          { at: 'tests', via: [[335, 328], [335, 272]], alert: true },
          { at: 'tests', via: [], state: 1 },
          { at: 'code', via: [[335, 328], [450, 328]] },
          { at: 'code', via: [], state: 2 },
        ],
      },
      {
        id: 'reparer',
        birth: [450, 328],
        steps: [
          { at: 'code', via: [], state: 0, alert: true },
          { at: 'tests', via: [[335, 328], [335, 272]], alert: true },
          { at: 'reparateur', also: ['ytosign'], via: [[385, 272], [565, 272], [565, 230]] },
          { at: 'tests', via: [[565, 272], [385, 272]], state: 1 },
          { at: 'tests', also: ['mainteneur'], via: [], state: 2, alert: true },
        ],
      },
      {
        id: 'ci',
        birth: [565, 376],
        steps: [
          { at: 'code', via: [], state: 0, alert: true },
          { at: 'ci', via: [[652, 376], [652, 93], [565, 93]], state: 1, alert: true },
          { at: 'ci', also: ['tests'], via: [], state: 2 },
          { at: 'ci', via: [], state: 3 },
          { at: 'mainteneur', via: [[450, 93], [450, 48]], state: 4 },
        ],
      },
    ],
  },

  qa360: {
    height: 380,
    frame: { x: 15, y: 15, w: 410, h: 345, labelX: 412, labelY: 348 },
    boxes: [
      { id: 'ci', x: 30, y: 40, w: 150, h: 56, tone: 'external' },
      { id: 'run', x: 260, y: 40, w: 150, h: 56, tone: 'app' },
      { id: 'suite', x: 30, y: 160, w: 150, h: 56, tone: 'external' },
      { id: 'cles', x: 260, y: 160, w: 150, h: 56, tone: 'data' },
      { id: 'preuve', x: 260, y: 280, w: 150, h: 56, tone: 'data' },
      { id: 'tiers', x: 490, y: 40, w: 150, h: 56, tone: 'people' },
      { id: 'verify', x: 490, y: 160, w: 150, h: 56, tone: 'app' },
      { id: 'page', x: 490, y: 280, w: 150, h: 56, tone: 'app' },
    ],
    edges: [
      { d: 'M180 68 H258' },
      { d: 'M300 96 V128 H105 V158', start: true },
      { d: 'M335 96 V158', start: true },
      { d: 'M395 96 V128 H440 V308 H412' },
      { d: 'M410 322 H462 V68 H488' },
      { d: 'M565 96 V158', start: true },
      { d: 'M640 68 H655 V248 H565 V278', start: true },
    ],
    scenarios: [
      {
        id: 'sceller',
        birth: [105, 128],
        steps: [
          { at: 'ci', via: [], state: 0 },
          { at: 'run', via: [[105, 68], [220, 68]] },
          { at: 'suite', via: [[300, 68], [300, 128], [105, 128]] },
          { at: 'run', via: [[300, 128], [335, 128]], state: 1 },
          { at: 'cles', via: [], state: 2 },
          { at: 'preuve', via: [[440, 128], [440, 250]] },
        ],
      },
      {
        id: 'verifier',
        birth: [440, 250],
        steps: [
          { at: 'preuve', via: [], state: 0 },
          { at: 'tiers', via: [[440, 322], [462, 322], [462, 128], [565, 128]] },
          { at: 'verify', via: [], state: 1 },
          { at: 'tiers', via: [], state: 2 },
          { at: 'page', also: ['tiers'], via: [[655, 128], [655, 248], [565, 248]] },
        ],
      },
      {
        id: 'alteree',
        birth: [440, 250],
        steps: [
          { at: 'preuve', via: [], state: 0 },
          { at: 'tiers', via: [[440, 322], [462, 322], [462, 128], [565, 128]], state: 1, alert: true },
          { at: 'verify', via: [], alert: true },
          { at: 'tiers', via: [], state: 2, alert: true },
        ],
      },
      {
        id: 'indecis',
        birth: [105, 128],
        steps: [
          { at: 'ci', via: [], state: 0 },
          { at: 'run', via: [[105, 68], [220, 68]] },
          { at: 'suite', via: [[300, 68], [300, 128], [105, 128]], state: 1 },
          { at: 'run', via: [[300, 128], [335, 128]] },
          { at: 'preuve', also: ['cles'], via: [[440, 128], [440, 250]], state: 2 },
        ],
      },
    ],
  },

  'contract-reader': {
    height: 380,
    frame: { x: 245, y: 125, w: 415, h: 235, labelX: 648, labelY: 345 },
    boxes: [
      { id: 'visiteur', x: 30, y: 30, w: 150, h: 56, tone: 'people' },
      { id: 'interface', x: 260, y: 30, w: 150, h: 56, tone: 'app' },
      { id: 'ia', x: 30, y: 150, w: 150, h: 56, tone: 'external' },
      { id: 'api', x: 260, y: 150, w: 150, h: 56, tone: 'app' },
      { id: 'extraction', x: 490, y: 150, w: 150, h: 56, tone: 'app' },
      { id: 'rapport', x: 260, y: 270, w: 150, h: 56, tone: 'app' },
      { id: 'memoire', x: 490, y: 270, w: 150, h: 56, tone: 'data' },
    ],
    edges: [
      { d: 'M180 58 H258', start: true },
      { d: 'M335 86 V148', start: true },
      { d: 'M410 178 H488', start: true },
      { d: 'M260 178 H182', start: true },
      { d: 'M335 206 V268' },
      { d: 'M410 298 H488' },
      { d: 'M565 270 V238 H385 V208' },
    ],
    scenarios: [
      {
        id: 'analyser',
        birth: [105, 117],
        steps: [
          { at: 'visiteur', via: [], state: 0 },
          { at: 'interface', via: [[105, 58], [220, 58]] },
          { at: 'api', via: [[335, 58], [335, 117]] },
          { at: 'extraction', via: [[335, 178], [450, 178]], state: 1 },
          { at: 'ia', via: [[335, 178], [220, 178]], state: 2 },
          { at: 'rapport', via: [[335, 178], [335, 238]], state: 3 },
          { at: 'memoire', via: [[335, 298], [450, 298]] },
          { at: 'interface', also: ['visiteur'], via: [[565, 298], [565, 238], [385, 238], [385, 117]] },
        ],
      },
      {
        id: 'invalide',
        birth: [105, 117],
        steps: [
          { at: 'visiteur', via: [], state: 0 },
          { at: 'interface', via: [[105, 58], [220, 58]] },
          { at: 'api', via: [[335, 58], [335, 117]] },
          { at: 'extraction', via: [[335, 178], [450, 178]], state: 1, alert: true },
          { at: 'interface', also: ['visiteur'], via: [[335, 178], [335, 117]], alert: true },
        ],
      },
      {
        id: 'pause',
        birth: [105, 117],
        steps: [
          { at: 'visiteur', via: [], state: 0 },
          { at: 'interface', via: [[105, 58], [220, 58]] },
          { at: 'api', via: [[335, 58], [335, 117]], state: 1, alert: true },
          { at: 'interface', also: ['visiteur'], via: [[335, 58], [220, 58]], alert: true },
        ],
      },
    ],
  },
} satisfies Record<ProjectSlug, FlowLayout>;

/**
 * La méthode « Preuve d'abord », sur l'accueil : six étapes en boucle (1 → 3 en haut, 4 → 6 en bas, de droite à
 * gauche), le retour en pointillé quand une quality gate renvoie un agent, et la boucle de 6 vers 1.
 */
export const methodLayout = {
  height: 300,
  boxes: [
    { id: 'cadrer', x: 30, y: 40, w: 150, h: 64, tone: 'people' },
    { id: 'specifier', x: 260, y: 40, w: 150, h: 64, tone: 'app' },
    { id: 'orchestrer', x: 490, y: 40, w: 150, h: 64, tone: 'data' },
    { id: 'garder', x: 490, y: 200, w: 150, h: 64, tone: 'app' },
    { id: 'observer', x: 260, y: 200, w: 150, h: 64, tone: 'app' },
    { id: 'prouver', x: 30, y: 200, w: 150, h: 64, tone: 'data' },
  ],
  edges: [
    { d: 'M180 72 H258' },
    { d: 'M410 72 H488' },
    { d: 'M545 104 V198' },
    { d: 'M600 198 V106', dashed: true },
    { d: 'M490 232 H412' },
    { d: 'M260 232 H182' },
    { d: 'M105 200 V106', dashed: true },
  ],
  scenarios: [
    {
      id: 'passe',
      birth: [105, 20],
      steps: [
        { at: 'cadrer', via: [], state: 0 },
        { at: 'specifier', via: [[105, 72], [220, 72]], state: 1 },
        { at: 'orchestrer', via: [[335, 72], [450, 72]], state: 2 },
        { at: 'garder', via: [[545, 72], [545, 152]], state: 3 },
        { at: 'observer', via: [[545, 232], [450, 232]], state: 4 },
        { at: 'prouver', via: [[335, 232], [220, 232]], state: 5 },
        { at: 'cadrer', also: ['prouver'], via: [[105, 232], [105, 152]] },
      ],
    },
    {
      id: 'erreur',
      birth: [450, 72],
      steps: [
        { at: 'orchestrer', via: [], state: 0 },
        { at: 'garder', via: [[545, 72], [545, 152]], state: 1, alert: true },
        { at: 'orchestrer', via: [[600, 152], [600, 120], [450, 120], [450, 72]], state: 2 },
        { at: 'garder', via: [[545, 72], [545, 152]], state: 3 },
        { at: 'prouver', via: [[545, 232], [450, 232], [335, 232], [220, 232]], state: 4 },
      ],
    },
  ],
} satisfies FlowLayout;
