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
};
