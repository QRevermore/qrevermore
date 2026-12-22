import type { CompareContent } from './types.ts';

export const fr: CompareContent = {
  title: 'Comparatif des générateurs de QR code gratuits',
  description:
    'Compte, expiration, formats, lien modifiable : ce que proposent QRevermore et six autres générateurs gratuits, chaque fait relié à sa page officielle.',
  h1: 'Comparatif des générateurs de QR code gratuits',
  intro:
    'Pour un code sans compte et qui n’expire jamais, un code statique suffit, et plusieurs outils en font gratuitement. Ce qui change : les fichiers fournis, l’endroit où va votre contenu et ce qui est réservé aux clients payants.',
  disclosure:
    'Nous éditons QRevermore : gardez-le en tête en lisant cette page. Nous citons seulement ce que chaque produit dit sur son propre site, avec le lien et la date de vérification. Ce que nous n’avons pas pu vérifier n’y figure pas.',
  source: 'Source',
  checked: 'vérifié le {date}',
  ours: {
    title: 'Ce que fait QRevermore, et ce qu’il ne fait pas',
    items: [
      'Gratuit, sans compte, sans filigrane et sans limite de nombre.',
      'Des codes statiques uniquement : votre lien est dans le code, sans redirection, donc rien ne peut expirer.',
      'PNG, JPEG, WebP, SVG, PDF et EPS, tous avec vos couleurs, votre logo et votre cadre.',
      'Le code est créé dans votre navigateur : ce que vous tapez n’est pas envoyé à un serveur. Le code source est public.',
      'Ce qu’il ne sait pas faire : changer la destination d’un code imprimé, ou compter ses scans.',
    ],
  },
  choose: {
    title: 'Quand vaut-il mieux choisir un autre outil ?',
    items: [
      'Vous devez changer le lien après l’impression : prenez un outil à codes dynamiques, comme Canva ou une offre payante de Bitly, et vérifiez ce qu’ils deviennent si vous arrêtez de payer.',
      'Vous voulez des statistiques de scan : les offres payantes de Bitly et Canva Business ou Enterprise en ont.',
      'Vous concevez toute l’affiche ou le flyer : Adobe Express et Canva placent le code directement dans la création.',
      'Votre contenu ne change pas, ou mène à une page que vous gérez : un code statique gratuit suffit, avec QRevermore ou un autre outil.',
    ],
  },
  others: 'Ce que proposent les autres générateurs',
  cta: 'Créer un QR code gratuit',
  facts: {
    'adobe-free':
      'Gratuit, et ses codes n’expirent jamais. Ils sont statiques : une nouvelle adresse demande un nouveau code.',
    'adobe-files': 'Téléchargement en PNG, JPEG ou PDF, avec vos couleurs et votre logo.',
    'bitly-free': 'L’offre gratuite donne 2 QR codes par mois, avec des scans illimités.',
    'bitly-paid':
      'Les codes gratuits se téléchargent en PNG, JPEG ou SVG. Ajouter un logo, changer la destination et voir les statistiques demandent une offre payante.',
    'canva-dynamic':
      'Crée des codes statiques, et des codes dynamiques dont le lien peut changer ensuite.',
    'canva-files': 'Enregistre le code en PNG, JPG, SVG ou PDF.',
    'canva-paid':
      'Remplacer le logo Canva par votre icône et voir les statistiques de scan demandent Canva Business ou Enterprise.',
    'goqr-files': 'Téléchargement en PNG, JPG, GIF, SVG, EPS ou PDF.',
    'goqr-data':
      'Déclare ne pas analyser les codes créés sur son site et garder les images environ 30 secondes.',
    'qrcg-static': 'Les codes statiques simples sont gratuits, sans compte, et n’expirent jamais.',
    'qrcg-files': 'Sans compte, le fichier est un JPG. Il en faut un pour le PNG, le SVG et l’EPS.',
    'qrcg-trial':
      'Les codes dynamiques font partie d’un essai de 14 jours. À la fin, ils sont désactivés et ne mènent plus à votre page.',
    'monkey-free':
      'Les codes statiques sont gratuits, y compris pour une entreprise, et n’expirent pas.',
    'monkey-files':
      'Téléchargement en PNG, SVG, PDF ou EPS. Les fichiers PDF et EPS n’ont ni le logo ni le design.',
  },
};
