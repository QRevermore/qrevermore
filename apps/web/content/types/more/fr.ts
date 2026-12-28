import type { MorePagesContent } from './types.ts';

export const fr: MorePagesContent = {
  whatsapp: {
    picture: {
      alt: 'QR code vert dans un cadre en forme de bulle, avec le texte « Écrivez-nous ».',
      caption: 'Un code WhatsApp dans le cadre Bulle, fait avec ce générateur.',
    },
    start: 'Partir de ce modèle, avec une planche d’autocollants',
    uses: {
      title: 'À quoi sert un QR code WhatsApp ?',
      items: [
        {
          name: 'Vente à emporter',
          text: 'Sur le sac ou la boîte : « Bonjour, je voudrais recommander ». Les habitués n’attendent plus au téléphone.',
        },
        {
          name: 'Vitrine',
          text: 'Après la fermeture, un passant demande un prix ou une taille ; vous répondez le lendemain matin.',
        },
        {
          name: 'Artisans',
          text: 'Sur la camionnette ou la facture : le client envoie la photo de la fuite avant votre déplacement.',
        },
        {
          name: 'Location de vacances',
          text: 'Sur le frigo : vos hôtes vous joignent en un scan, avec le nom du logement déjà dans le message.',
        },
      ],
    },
    detail: {
      title: 'Quel premier message écrire ?',
      items: [
        {
          name: 'Pour prendre des commandes',
          text: '« Bonjour, je voudrais commander à emporter pour… »',
        },
        {
          name: 'Pour faire un devis',
          text: '« Bonjour, j’ai besoin d’un devis pour… Voici une photo. »',
        },
        {
          name: 'Pour savoir où on vous a trouvé',
          text: '« Bonjour, j’ai vu votre affiche à la gare. » Faites un code par endroit, chacun avec son message.',
        },
      ],
    },
    faq: [
      {
        q: 'Le message part-il tout seul au moment du scan ?',
        a: 'Non. WhatsApp s’ouvre avec le texte prêt, et la personne peut le modifier. Rien ne part avant qu’elle appuie sur Envoyer.',
      },
      {
        q: 'Un QR code peut-il ouvrir un groupe WhatsApp ?',
        a: 'Oui, mais avec le type Lien : dans les réglages du groupe, copiez le lien d’invitation et collez-le. Toute personne qui scanne peut demander à entrer : réservez ce code aux lieux de confiance.',
      },
    ],
  },
  vcard: {
    picture: {
      alt: 'QR code sombre dans un cadre, avec le texte « Scannez pour mon contact ».',
      caption: 'Un code de contact prêt pour une carte de visite, fait avec ce générateur.',
    },
    start: 'Partir de ce modèle, avec la carte de visite à imprimer',
    uses: {
      title: 'Où mettre un QR code avec ses coordonnées ?',
      items: [
        {
          name: 'Carte de visite',
          text: 'Au dos, pour garder un recto lisible. Votre numéro reste dans le téléphone même si la carte se perd.',
        },
        {
          name: 'Badge de salon',
          text: 'Les visiteurs scannent le badge ou le stand : plus besoin d’épeler une adresse e-mail dans le bruit.',
        },
        {
          name: 'Signature d’e-mail',
          text: 'La personne qui vous lit sur ordinateur scanne l’écran et vous a dans son téléphone.',
        },
        {
          name: 'Accueil d’entreprise',
          text: 'Un seul code avec le standard, l’adresse et le site de la société.',
        },
      ],
    },
    detail: {
      title: 'Quelles informations mettre ?',
      items: [
        { name: 'Toujours', text: 'Prénom, nom, numéro de portable et adresse e-mail.' },
        {
          name: 'Pour le travail',
          text: 'Société, fonction et site web : on se souvient mieux d’où l’on vous connaît.',
        },
        {
          name: 'Seulement si c’est utile',
          text: 'Adresse postale et note. Chaque champ ajoute des points, et un code dense prend plus de place sur la carte.',
        },
      ],
    },
    faq: [
      {
        q: 'Puis-je ajouter ma photo à la fiche ?',
        a: 'Pas dans le code : une photo est bien trop lourde. Mettez plutôt le lien de votre page de profil dans le champ du site web.',
      },
      {
        q: 'Est-ce lisible sur iPhone et sur Android ?',
        a: 'Oui. L’appareil photo reconnaît le contact et propose de l’enregistrer, sans application à installer.',
      },
    ],
  },
  review: {
    picture: {
      alt: 'QR code dans un cadre à cinq étoiles, avec le texte « Scannez pour laisser un avis ».',
      caption: 'Un code d’avis dans le cadre Étoiles, fait avec ce générateur.',
    },
    start: 'Partir de ce modèle, avec une planche d’autocollants',
    uses: {
      title: 'Où placer un QR code pour les avis ?',
      items: [
        {
          name: 'Restaurant',
          text: 'Dans le porte-addition, quand le repas est encore frais dans les esprits.',
        },
        {
          name: 'Salon de coiffure',
          text: 'Près du miroir ou de la caisse, juste après « Ça vous plaît ? ».',
        },
        {
          name: 'Garage, réparation',
          text: 'Sur la facture, avec une phrase courte comme « Bien réparé ? Dites-le ».',
        },
        {
          name: 'Boutique en ligne',
          text: 'Sur une carte dans le colis, pour des clients que vous ne croisez jamais.',
        },
      ],
    },
    detail: {
      title: 'Comment trouver mon lien d’avis Google ?',
      ordered: true,
      items: [
        {
          name: 'Ouvrez votre fiche',
          text: 'Sur un ordinateur, connectez-vous au compte Google qui gère l’établissement et accédez à votre fiche.',
        },
        {
          name: 'Ouvrez les avis',
          text: 'Sélectionnez « Voir les avis », puis « Recueillez plus d’avis ».',
        },
        {
          name: 'Copiez le lien',
          text: 'Sélectionnez « Copier » à côté du lien, puis collez-le dans le formulaire ci-dessus.',
        },
      ],
    },
    faq: [
      {
        q: 'Google me donne déjà un QR code. Pourquoi en refaire un ?',
        a: 'Celui de Google ouvre la même page et marche bien. Ici, vous ajoutez vos couleurs, un cadre qui dit quoi faire et une planche prête à imprimer.',
      },
      {
        q: 'Puis-je offrir une remise contre un avis ?',
        a: 'Non. Pour Google, récompenser un avis, sa modification ou son retrait est un faux engagement, et votre fiche peut être limitée.',
      },
    ],
  },
  event: {
    picture: {
      alt: 'QR code dans un cadre en forme de ticket, avec le texte « Scannez pour l’événement ».',
      caption: 'Un code d’événement dans le cadre Ticket, fait avec ce générateur.',
    },
    start: 'Partir de ce modèle, avec un chevalet de table',
    uses: {
      title: 'Que peut faire un QR code pour un événement ?',
      items: [
        {
          name: 'Avant',
          text: 'Sur l’affiche : on note la date, ou on ouvre la billetterie pendant qu’on y pense.',
        },
        {
          name: 'À l’entrée',
          text: 'Sur un panneau : le programme, le plan ou le Wi-Fi, sans papier à distribuer.',
        },
        {
          name: 'Pendant',
          text: 'Sur les tables : les invités ajoutent leurs photos à un album partagé.',
        },
        {
          name: 'Après',
          text: 'Sur la dernière diapositive : la présentation, ou un formulaire pour recueillir les avis.',
        },
      ],
    },
    detail: {
      title: 'Quel type choisir ?',
      items: [
        {
          name: 'Pour noter la date : Événement',
          text: 'La date, l’heure et le lieu sont dans le code et vont dans l’agenda du téléphone, même sans connexion.',
        },
        {
          name: 'Pour la billetterie : Lien',
          text: 'Collez l’adresse de la page où l’on réserve.',
        },
        {
          name: 'Pour le programme : Lien',
          text: 'Collez l’adresse d’une page ou d’un PDF en ligne. Vous pouvez le corriger après l’impression, tant que l’adresse ne change pas.',
        },
        {
          name: 'Pour réunir les photos : Lien',
          text: 'Créez un album partagé où les invités peuvent ajouter des photos, puis collez son lien d’invitation.',
        },
      ],
      href: '/url',
    },
    faq: [
      {
        q: 'Un seul code peut-il noter la date et vendre des billets ?',
        a: 'Pas directement : un code fait une seule chose. Mettez les deux boutons sur la page de l’événement, ou imprimez deux codes avec un texte clair sous chacun.',
      },
      {
        q: 'Puis-je faire un billet différent pour chaque invité ?',
        a: 'Le générateur en série crée une liste de codes uniques, mais QRevermore ne les contrôle pas à l’entrée. Pour une entrée payante, passez par un service de billetterie.',
      },
    ],
  },
};
