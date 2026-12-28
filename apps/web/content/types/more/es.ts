import type { MorePagesContent } from './types.ts';

export const es: MorePagesContent = {
  whatsapp: {
    picture: {
      alt: 'Código QR verde en un marco con forma de bocadillo y el texto «Escríbenos».',
      caption: 'Un código de WhatsApp en el marco Bocadillo, hecho con este generador.',
    },
    start: 'Empezar con este diseño y una hoja de pegatinas',
    uses: {
      title: '¿Para qué sirve un código QR de WhatsApp?',
      items: [
        {
          name: 'Comida para llevar',
          text: 'En la bolsa o la caja: «Hola, quiero repetir mi pedido». Los clientes fijos ya no esperan al teléfono.',
        },
        {
          name: 'Escaparate',
          text: 'Con la tienda cerrada, alguien pregunta un precio o una talla y le respondes por la mañana.',
        },
        {
          name: 'Fontaneros, electricistas…',
          text: 'En la furgoneta o la factura: el cliente manda una foto de la avería antes de que salgas.',
        },
        {
          name: 'Alojamiento turístico',
          text: 'En la nevera: los huéspedes te escriben con un escaneo y el nombre del piso ya está en el mensaje.',
        },
      ],
    },
    detail: {
      title: '¿Qué primer mensaje escribo?',
      items: [
        {
          name: 'Para recibir pedidos',
          text: '«Hola, quiero hacer un pedido para recoger a las…»',
        },
        {
          name: 'Para dar un presupuesto',
          text: '«Hola, necesito un presupuesto para… Te mando una foto.»',
        },
        {
          name: 'Para saber dónde te vieron',
          text: '«Hola, he visto tu cartel en la estación.» Haz un código por lugar, cada uno con su mensaje.',
        },
      ],
    },
    faq: [
      {
        q: '¿El mensaje se envía solo al escanear?',
        a: 'No. WhatsApp se abre con el texto listo y la persona puede cambiarlo. No sale nada hasta que pulsa Enviar.',
      },
      {
        q: '¿Un código QR puede abrir un grupo de WhatsApp?',
        a: 'Sí, pero con el tipo Enlace: en los ajustes del grupo, copia el enlace de invitación y pégalo. Cualquiera que lo escanee puede pedir entrar, así que ponlo solo en sitios de confianza.',
      },
    ],
  },
  vcard: {
    picture: {
      alt: 'Código QR oscuro en un marco con el texto «Escanea para guardar mi contacto».',
      caption: 'Un código de contacto listo para una tarjeta de visita, hecho con este generador.',
    },
    start: 'Empezar con este diseño y la tarjeta de visita para imprimir',
    uses: {
      title: '¿Dónde se pone un código QR de contacto?',
      items: [
        {
          name: 'Tarjeta de visita',
          text: 'En el reverso, para dejar limpia la cara principal. Tu número se queda en el móvil aunque se pierda la tarjeta.',
        },
        {
          name: 'Acreditación de feria',
          text: 'Los visitantes escanean la acreditación o el estand y nadie tiene que deletrear un correo entre el ruido.',
        },
        {
          name: 'Firma del correo',
          text: 'Quien te lee en el ordenador escanea la pantalla y ya te tiene en el móvil.',
        },
        {
          name: 'Recepción',
          text: 'Un solo código con el teléfono, la dirección y la web de la empresa.',
        },
      ],
    },
    detail: {
      title: '¿Qué datos conviene incluir?',
      items: [
        { name: 'Siempre', text: 'Nombre, apellidos, móvil y correo electrónico.' },
        {
          name: 'Para el trabajo',
          text: 'Empresa, cargo y web: ayudan a recordar de qué te conocen.',
        },
        {
          name: 'Solo si hace falta',
          text: 'Dirección postal y nota. Cada dato añade puntos, y un código denso ocupa más sitio en la tarjeta.',
        },
      ],
    },
    faq: [
      {
        q: '¿Puedo añadir mi foto a la ficha?',
        a: 'Dentro del código no: una foto pesa demasiado. Pon el enlace de tu perfil en el campo de la web.',
      },
      {
        q: '¿Funciona en iPhone y en Android?',
        a: 'Sí. La cámara reconoce el contacto y ofrece guardarlo, sin instalar ninguna aplicación.',
      },
    ],
  },
  review: {
    picture: {
      alt: 'Código QR en un marco con cinco estrellas y el texto «Escanea para dejar una reseña».',
      caption: 'Un código para reseñas en el marco Estrellas, hecho con este generador.',
    },
    start: 'Empezar con este diseño y una hoja de pegatinas',
    uses: {
      title: '¿Dónde pongo el código para pedir reseñas?',
      items: [
        { name: 'Restaurante', text: 'Junto a la cuenta, cuando la comida todavía está reciente.' },
        {
          name: 'Peluquería',
          text: 'Al lado del espejo o de la caja, justo después de «¿Te gusta?».',
        },
        {
          name: 'Taller',
          text: 'En la factura, con una frase corta como «¿Ha quedado bien? Cuéntalo».',
        },
        {
          name: 'Tienda en línea',
          text: 'En una tarjeta dentro del paquete, para clientes que nunca ves en persona.',
        },
      ],
    },
    detail: {
      title: '¿Cómo encuentro mi enlace de reseñas de Google?',
      ordered: true,
      items: [
        {
          name: 'Abre tu perfil',
          text: 'En un ordenador, inicia sesión con la cuenta de Google que gestiona el negocio y ve a tu Perfil de Empresa.',
        },
        {
          name: 'Abre las reseñas',
          text: 'Selecciona «Leer reseñas» y luego «Consigue más reseñas».',
        },
        {
          name: 'Copia el enlace',
          text: 'Selecciona «Copiar» junto al enlace y pégalo en el formulario de arriba.',
        },
      ],
    },
    faq: [
      {
        q: 'Google ya me da un código QR. ¿Para qué hacer otro?',
        a: 'El de Google abre la misma página y funciona bien. Aquí añades tus colores, un marco que dice qué hacer y una hoja lista para imprimir.',
      },
      {
        q: '¿Puedo ofrecer un descuento a cambio de una reseña?',
        a: 'No. Para Google, premiar una reseña, su cambio o su retirada es interacción falsa, y puede limitar tu perfil.',
      },
    ],
  },
  event: {
    picture: {
      alt: 'Código QR en un marco con forma de entrada y el texto «Escanea para el evento».',
      caption: 'Un código de evento en el marco Entrada, hecho con este generador.',
    },
    start: 'Empezar con este diseño y una tarjeta de mesa',
    uses: {
      title: '¿Qué puede hacer un código QR en un evento?',
      items: [
        {
          name: 'Antes',
          text: 'En el cartel: la gente guarda la fecha o abre la venta de entradas mientras lo tiene en mente.',
        },
        {
          name: 'En la puerta',
          text: 'En un panel: el programa, el plano o el wifi, sin repartir papel.',
        },
        {
          name: 'Durante',
          text: 'En las mesas: los invitados suben sus fotos a un álbum compartido.',
        },
        {
          name: 'Después',
          text: 'En la última diapositiva: la presentación o un formulario para recoger opiniones.',
        },
      ],
    },
    detail: {
      title: '¿Qué tipo elijo?',
      items: [
        {
          name: 'Para guardar la fecha: Evento',
          text: 'El día, la hora y el lugar van en el código y pasan al calendario del móvil, incluso sin conexión.',
        },
        {
          name: 'Para las entradas: Enlace',
          text: 'Pega la dirección de la página donde se compran o se reservan.',
        },
        {
          name: 'Para el programa: Enlace',
          text: 'Pega la dirección de una página o de un PDF en línea. Puedes corregirlo después de imprimir si la dirección no cambia.',
        },
        {
          name: 'Para reunir las fotos: Enlace',
          text: 'Crea un álbum compartido en el que los invitados puedan añadir fotos y pega su enlace de invitación.',
        },
      ],
      href: '/url',
    },
    faq: [
      {
        q: '¿Un mismo código puede guardar la fecha y vender entradas?',
        a: 'Directamente no: un código hace una sola cosa. Pon los dos botones en la página del evento o imprime dos códigos con un texto claro debajo.',
      },
      {
        q: '¿Puedo hacer una entrada distinta para cada invitado?',
        a: 'El generador en serie crea una lista de códigos únicos, pero QRevermore no los comprueba en la puerta. Si la entrada es de pago, usa un servicio de venta de entradas.',
      },
    ],
  },
};
