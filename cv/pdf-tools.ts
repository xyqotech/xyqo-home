import { createHash } from 'node:crypto';

/** Empreinte SHA-256 en hexadécimal. */
export function sha256(data: string | Uint8Array): string {
  return createHash('sha256').update(data).digest('hex');
}

/** Nombre de pages d'un PDF : ses objets « /Type /Page » (sans compter l'arbre « /Pages »). */
export function pdfPageCount(pdf: Uint8Array): number {
  return Buffer.from(pdf).toString('latin1').match(/\/Type\s*\/Page(?![A-Za-z])/g)?.length ?? 0;
}
