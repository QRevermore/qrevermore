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
};
