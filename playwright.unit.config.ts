import { defineConfig } from '@playwright/test';

// Tests unitaires : fonctions pures et contenus, sans navigateur ni serveur.
export default defineConfig({
  testDir: './tests/unit',
  reporter: [['list']],
});
