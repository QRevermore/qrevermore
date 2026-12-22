import type { ToolPagesContent } from './types.ts';

export const fr: ToolPagesContent = {
  'qr-code-with-logo': {
    title: 'Générateur de QR code avec logo gratuit',
    description:
      'Placez votre logo au centre d’un QR code et voyez aussitôt s’il se scanne. Gratuit, sans inscription ni filigrane, et l’image reste sur votre appareil.',
    h1: 'Générateur de QR code avec logo',
    name: 'QR code avec logo',
    card: 'Votre logo au centre, vérifié en direct.',
    intro:
      'Déposez votre logo ci-dessous : il se place au milieu du code. Le générateur renforce le code pour lui faire de la place, puis relit le résultat et vous dit si les téléphones pourront le scanner.',
    how: {
      title: 'Comment mettre mon logo dans un QR code ?',
      steps: [
        'Collez votre lien, ou choisissez un autre type de contenu.',
        'Dans l’onglet Logo, ajoutez votre image ou prenez une icône, puis réglez sa taille.',
        'Attendez « Vérifié : il se scanne », puis téléchargez le code en PNG, SVG ou PDF.',
      ],
    },
    tips: {
      title: 'Fichier, taille et solution si la vérification échoue',
      items: [
        'Fichier : PNG, JPEG, WebP, GIF ou SVG. Rognez d’abord le vide autour du logo : il paraîtra plus grand sans cacher davantage le code.',
        'Taille : commencez à 22 % de la largeur, le réglage par défaut. Le curseur s’arrête à 30 %, car un logo plus grand cache trop de points.',
        'La vérification échoue ? Cliquez sur la correction proposée. S’il n’y en a pas, raccourcissez le lien : un code moins dense supporte mieux un logo.',
      ],
    },
    faq: [
      {
        q: 'Mon logo est-il envoyé quelque part ?',
        a: 'Non. Votre navigateur ouvre l’image et la dessine dans le code. Ni le logo ni le lien ne partent vers un serveur.',
      },
      {
        q: 'Dois-je régler moi-même la correction d’erreurs ?',
        a: 'Non. Ajouter un logo la fait passer au niveau H, le plus fort, et le retirer la ramène à la normale. Vous pouvez toujours choisir un niveau dans l’onglet Avancé.',
      },
      {
        q: 'Puis-je utiliser un logo large ou un nom complet ?',
        a: 'Oui, mais il est réduit pour tenir dans un carré, et les lettres deviennent petites. Le symbole ou les initiales se reconnaissent mieux ; le nom complet peut aller dans le cadre.',
      },
    ],
  },
  'restaurant-menu-qr-code': {
    title: 'QR code pour menu de restaurant, gratuit',
    description:
      'Transformez le lien de votre carte en chevalet de table prêt à imprimer. Gratuit, sans compte ni abonnement ; le code reste valable si les plats changent.',
    h1: 'QR code pour un menu de restaurant',
    name: 'QR code de menu',
    card: 'Du lien de la carte au chevalet de table.',
    intro:
      'Collez le lien de votre carte et imprimez le chevalet. Les couleurs, le cadre et le texte « Scannez pour le menu » sont déjà en place, et le code contient votre propre lien, sans abonnement derrière.',
    how: {
      title: 'Comment passer de ma carte à la table ?',
      steps: [
        'Mettez la carte en ligne et copiez son lien. Pas de site ? Un PDF dans un dossier partagé en ligne convient aussi.',
        'Collez le lien ci-dessous. Changez les couleurs ou ajoutez votre logo si vous voulez.',
        'Ouvrez le chevalet de table, téléchargez le PDF, imprimez-le à 100 % et pliez-le au milieu.',
      ],
    },
    tips: {
      title: 'Lien, mises à jour et taille d’impression',
      items: [
        'Où héberger la carte : votre site, votre page de réservation ou de commande, ou un PDF partagé. Ouvrez d’abord le lien en navigation privée, pour vérifier qu’aucune connexion n’est demandée aux clients.',
        'Plats ou prix qui changent : gardez la même adresse et remplacez ce qu’elle affiche. Le code imprimé ne bouge pas.',
        'Sur la table : 3 cm au minimum, 5 cm pour être à l’aise. Le chevalet imprime le code plus grand, et vos clients le scannent sans le prendre en main.',
      ],
    },
    faq: [
      {
        q: 'Faut-il payer chaque mois pour que le code continue de marcher ?',
        a: 'Non. Le code contient votre lien et rien d’autre : pas d’abonnement, et il ne dépend pas de l’existence de QRevermore.',
      },
      {
        q: 'Un seul code peut-il ouvrir la carte en plusieurs langues ?',
        a: 'Oui, si votre page propose le choix de la langue. Sinon, faites un code par langue et écrivez la langue dans le cadre.',
      },
      {
        q: 'Puis-je imprimer un code différent par table ?',
        a: 'Oui, si votre outil de commande donne un lien par table. Collez la liste dans la génération en masse pour obtenir tous les codes d’un coup.',
      },
    ],
  },
};
