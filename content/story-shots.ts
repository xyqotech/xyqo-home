import type { StoryShot } from './types';

/**
 * Les captures des étapes « Comment ça marche ». Ce sont de vrais écrans, pris sur des instances
 * locales et jetables, avec des données fictives aux noms internationaux (Atelier Lumen, Claire
 * Martin, David Klein, Isabel Ferreira, adresses en exemple.test ou example.test…), sauf celles
 * marquées source: 'public' : de vraies pages publiques (GitHub Actions du dépôt public de
 * kalmqa-lab). Les scripts de capture restent hors du dépôt.
 *
 * Chemin et dimensions vivent ici, une seule fois ; le texte alternatif, traduit, vit dans
 * stories.fr.ts et stories.en.ts. Un test vérifie que chaque fichier existe et a ces dimensions.
 */
type Frame = Omit<StoryShot, 'alt'>;

export const shots = {
  qa360: {
    terminal: {
      src: '/projects/qa360/etapes/terminal.webp',
      width: 1560,
      height: 1090,
    },
    pageAutonome: {
      src: '/projects/qa360/etapes/page-autonome.webp',
      width: 1600,
      height: 635,
    },
    preuveAlteree: {
      src: '/projects/qa360/etapes/preuve-alteree.webp',
      width: 1600,
      height: 635,
    },
  },
  senbimo: {
    confier: { src: '/projects/senbimo/etapes/confier.webp', width: 1600, height: 1250 },
    mandat: { src: '/projects/senbimo/etapes/mandat.webp', width: 1560, height: 1202 },
    candidats: { src: '/projects/senbimo/etapes/candidats.webp', width: 1560, height: 1220 },
    bail: { src: '/projects/senbimo/etapes/bail.webp', width: 1590, height: 1218 },
    loyers: { src: '/projects/senbimo/etapes/loyers.webp', width: 1510, height: 1230 },
  },
  'kalmqa-lab': {
    ciPile: { src: '/projects/kalmqa-lab/etapes/ci-pile.webp', width: 1600, height: 797, source: 'public' },
    deploiement: { src: '/projects/kalmqa-lab/etapes/deploiement.webp', width: 1600, height: 836, source: 'public' },
    alerte: { src: '/projects/kalmqa-lab/etapes/alerte.webp', width: 1600, height: 574 },
    supervision: { src: '/projects/kalmqa-lab/etapes/supervision.webp', width: 1600, height: 744 },
  },
  // Images tirées des enregistrements du navigateur piloté par les agents, sur une instance locale de Ytosign.
  'agents-playwright': {
    planifier: { src: '/projects/agents-playwright/etapes/planifier.webp', width: 800, height: 450 },
    generer: { src: '/projects/agents-playwright/etapes/generer.webp', width: 800, height: 450 },
    reparer: { src: '/projects/agents-playwright/etapes/reparer.webp', width: 800, height: 450 },
  },
  ytosign: {
    envoi: {
      src: '/projects/ytosign/etapes/envoi.webp',
      width: 1600,
      height: 495,
    },
    champs: {
      src: '/projects/ytosign/etapes/champs.webp',
      width: 1600,
      height: 524,
    },
    lien: {
      src: '/projects/ytosign/etapes/lien.webp',
      width: 780,
      height: 1688,
    },
    signature: {
      src: '/projects/ytosign/etapes/signature.webp',
      width: 780,
      height: 1688,
    },
    verification: {
      src: '/projects/ytosign/etapes/verification.webp',
      width: 1400,
      height: 1150,
    },
  },
} satisfies Record<string, Record<string, Frame>>;
