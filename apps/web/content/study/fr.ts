import type { StudyContent } from './types.ts';

export const fr: StudyContent = {
  title: 'QR codes après un essai gratuit : le test',
  description:
    'Sept outils, un QR code créé pendant chaque essai gratuit, scanné de nouveau après la fin : la méthode, les dates, un tableau et les données brutes.',
  h1: 'Que devient un QR code après l’essai gratuit ?',
  intro:
    'Certains outils proposent un essai gratuit, et les codes créés pendant l’essai peuvent changer quand il se termine. Pour savoir ce que voit une personne, nous créons un code dans chaque outil et le scannons de nouveau après l’essai.',
  disclosure:
    'Nous éditons QRevermore, un générateur gratuit qui ne fait que des codes statiques : gardez-le en tête en lisant cette page. Elle donne des faits et des dates, sans note. Les outils dont les codes continuent de marcher sont présentés exactement comme les autres.',
  pending:
    'En préparation : aucun code n’a encore été scanné de nouveau, cette page n’a donc aucun résultat.',
  chosen: {
    title: 'Quels outils, et comment ont-ils été choisis ?',
    paragraphs: [
      'La liste a été arrêtée le 28 décembre 2026, avant la création du premier code. Un outil y figure si son propre site, lu ce jour-là, propose un essai gratuit avec des codes dynamiques et dit qu’aucune carte n’est demandée ou que rien n’est débité sans abonnement.',
      'QR.io n’a pas été retenu : les pages que nous avons lues ne disent ni l’un ni l’autre. Un outil qui demande une carte à l’inscription est retiré de la liste, et cette page le dit.',
    ],
  },
  method: {
    title: 'Comment se déroule le test ?',
    items: [
      'Un nouveau compte par outil, en essai gratuit, sans paiement. Un code dynamique par outil, avec les réglages par défaut.',
      'Chaque code mène à notre page d’accueil, avec le nom de l’outil dans l’adresse : https://qrevermore.com/?trial=…',
      'Le premier jour, nous lisons ce que contient le code, notre adresse ou une adresse de l’outil qui redirige vers elle, et vérifions qu’il ouvre notre page. La fin de l’essai affichée dans le compte est notée.',
      'Les codes sont créés avant le 5 janvier 2027 inclus et scannés de nouveau le 20 janvier 2027, après la fin de tous les essais, avec le même téléphone. Si un essai finit plus tard, son code est scanné le lendemain de la fin.',
      'Nous notons ce que montre le téléphone, avec la date, et gardons des captures datées du compte et de chaque scan. Elles sont disponibles sur demande.',
    ],
  },
  results: {
    title: 'Résultats',
    tool: 'Outil',
    trial: 'Essai annoncé',
    says: 'Ce que l’outil annonce pour la suite',
    kind: 'Ce que contient le code',
    created: 'Créé le',
    scanned: 'Scanné de nouveau le',
    outcome: 'Ce que le téléphone a montré',
    unknown: 'Pas encore connu',
    source: 'Source',
    checked: 'lue le {date}',
    csv: 'Télécharger les résultats bruts (CSV)',
  },
  limits: {
    title: 'Ce que ce test ne montre pas',
    items: [
      'Un code par outil, un téléphone, un pays : un autre compte ou un autre jour peut donner un autre résultat.',
      'L’état du jour du scan seulement. Un code qui marche ce jour-là peut s’arrêter plus tard, et un outil peut changer ses règles.',
      'Les essais seulement : les abonnements et les offres gratuites sans essai ne sont pas testés.',
      'Un code statique contient l’adresse elle-même et n’a besoin d’aucun service : il n’est pas concerné.',
    ],
  },
  corrections: {
    title: 'Une erreur ?',
    text: 'Écrivez à {email} avec la page ou la capture qui la montre. Chaque correction est indiquée ici avec sa date.',
    none: 'Aucune correction pour l’instant.',
  },
  says: {
    stops: 'Les codes dynamiques cessent de fonctionner sans abonnement.',
    screen: 'Les codes continuent de marcher, après un écran de l’outil d’environ 3 secondes.',
    limited:
      'Le compte passe à l’offre gratuite. Les codes les plus récents sont mis en pause s’il y en a plus qu’elle n’en permet.',
    twoWithAds: 'Jusqu’à deux codes dynamiques restent actifs, avec de la publicité.',
  },
  kind: {
    static: 'Notre adresse',
    redirect: 'Une adresse de l’outil, qui redirige',
  },
  outcome: {
    opens: 'Notre page',
    screenFirst: 'Une page de l’outil, puis la nôtre',
    toolPage: 'Une page de l’outil à la place de la nôtre',
    nothing: 'Une erreur, ou rien',
  },
};
