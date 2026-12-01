/**
 * Faux lien WhatsApp « sans numéro » pour les tests : il remplace WHATSAPP_URL au build et au démarrage
 * du serveur de test, pour que le bouton et la redirection existent. Ce n'est le lien de personne.
 * La même valeur est écrite dans .github/workflows/ci.yml (le build de la CI la lit).
 */
export const TEST_WHATSAPP_URL = 'https://wa.me/qr/XYQOTESTLIEN';
