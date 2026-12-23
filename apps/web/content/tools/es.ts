import type { ToolPagesContent } from './types.ts';

export const es: ToolPagesContent = {
  'qr-code-with-logo': {
    title: 'Generador de códigos QR con logo gratis',
    description:
      'Pon tu logo en el centro de un código QR y comprueba al momento si se escanea. Gratis, sin registro ni marca de agua; la imagen no sale de tu dispositivo.',
    h1: 'Generador de códigos QR con logo',
    name: 'Código QR con logo',
    card: 'Tu logo en el centro, comprobado al momento.',
    intro:
      'Suelta tu logo aquí abajo y se colocará en medio del código. El generador refuerza el código para hacerle sitio y luego lee el resultado para decirte si los móviles podrán escanearlo.',
    how: {
      title: '¿Cómo pongo mi logo en un código QR?',
      steps: [
        'Pega tu enlace o elige otro tipo de contenido.',
        'En la pestaña Logo, añade tu imagen o elige un icono y ajusta el tamaño.',
        'Espera a ver «Comprobado: se escanea» y descarga el código en PNG, SVG o PDF.',
      ],
    },
    tips: {
      title: 'Archivo, tamaño y qué hacer si la comprobación falla',
      items: [
        'Archivo: PNG, JPEG, WebP, GIF o SVG. Recorta antes el espacio vacío alrededor del logo: se verá más grande sin tapar más código.',
        'Tamaño: empieza con el 22 % del ancho, el valor inicial. El control se detiene en el 30 %, porque un logo mayor tapa demasiados puntos.',
        '¿Falla la comprobación? Haz clic en la solución propuesta. Si no hay ninguna, acorta el enlace: un código con menos puntos admite mejor un logo.',
      ],
    },
    faq: [
      {
        q: '¿Se sube mi logo a algún sitio?',
        a: 'No. Tu navegador abre la imagen y la dibuja en el código. Ni el logo ni el enlace se envían a un servidor.',
      },
      {
        q: '¿Tengo que ajustar yo la corrección de errores?',
        a: 'No. Al añadir un logo pasa a H, el nivel más alto, y al quitarlo vuelve a la normalidad. También puedes elegir un nivel en la pestaña Avanzado.',
      },
      {
        q: '¿Puedo usar un logo ancho o el nombre completo?',
        a: 'Sí, pero se reduce para caber en un cuadrado y las letras quedan pequeñas. El símbolo o las iniciales se reconocen mejor; el nombre completo puede ir en el marco.',
      },
    ],
  },
  'restaurant-menu-qr-code': {
    title: 'Código QR para la carta del restaurante',
    description:
      'Convierte el enlace de tu carta en una tarjeta de mesa lista para imprimir. Gratis, sin cuenta ni cuotas, y el código sigue valiendo si cambian los platos.',
    h1: 'Código QR para la carta de un restaurante',
    name: 'Código QR de carta',
    card: 'Del enlace de la carta a la tarjeta de mesa.',
    intro:
      'Pega el enlace de tu carta e imprime la tarjeta de mesa. Los colores, el marco y el texto «Escanea para ver la carta» ya están puestos, y el código lleva tu propio enlace, sin suscripción detrás.',
    how: {
      title: '¿Cómo llevo mi carta a la mesa?',
      steps: [
        'Sube la carta a internet y copia su enlace. ¿No tienes web? También sirve un PDF en una carpeta compartida en línea.',
        'Pega el enlace aquí abajo. Cambia los colores o añade tu logo si quieres.',
        'Abre la tarjeta de mesa, descarga el PDF, imprímelo al 100 % y dóblalo por la mitad.',
      ],
    },
    tips: {
      title: 'Enlace, cambios y tamaño de impresión',
      items: [
        'Dónde alojarla: tu web, tu página de reservas o pedidos, o un PDF compartido. Abre antes el enlace en una ventana privada para comprobar que no se pide iniciar sesión a los clientes.',
        'Si cambian platos o precios: mantén la misma dirección y sustituye lo que muestra. El código impreso no cambia.',
        'En la mesa: 3 cm como mínimo, 5 cm para ir cómodos. La tarjeta de mesa imprime el código más grande, y se escanea sin levantarla.',
      ],
    },
    faq: [
      {
        q: '¿Tengo que pagar cada mes para que el código funcione?',
        a: 'No. El código contiene tu enlace y nada más: no hay suscripción y no depende de que QRevermore siga en línea.',
      },
      {
        q: '¿Puede un solo código abrir la carta en varios idiomas?',
        a: 'Sí, si tu página permite elegir el idioma. Otra opción es un código por idioma, con el idioma escrito en el marco.',
      },
      {
        q: '¿Puedo imprimir un código distinto para cada mesa?',
        a: 'Sí, si tu herramienta de pedidos da un enlace por mesa. Pega la lista en la generación masiva para obtener todos los códigos de una vez.',
      },
    ],
  },
};
