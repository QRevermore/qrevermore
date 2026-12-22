import type { CompareContent } from './types.ts';

export const es: CompareContent = {
  title: 'Comparativa de generadores de QR gratis',
  description:
    'Cuenta, caducidad, formatos, enlace editable: qué ofrecen QRevermore y otros seis generadores gratuitos, con cada dato enlazado a su página oficial.',
  h1: 'Comparativa de generadores de códigos QR gratis',
  intro:
    'Para un código sin cuenta y que no caduque basta un código estático, y varias herramientas lo hacen gratis. Cambian los archivos que recibes, adónde va tu contenido y lo que se reserva a los clientes de pago.',
  disclosure:
    'Nosotros hacemos QRevermore: tenlo en cuenta al leer esta página. Solo citamos lo que cada producto dice en su propia web, con el enlace y la fecha en que lo comprobamos. Lo que no pudimos comprobar no aparece.',
  source: 'Fuente',
  checked: 'comprobado el {date}',
  ours: {
    title: 'Qué hace QRevermore y qué no',
    items: [
      'Gratis, sin cuenta, sin marca de agua y sin límite de códigos.',
      'Solo códigos estáticos: tu enlace está en el código, sin redirección, así que no hay nada que pueda caducar.',
      'PNG, JPEG, WebP, SVG, PDF y EPS, todos con tus colores, tu logo y tu marco.',
      'El código se crea en tu navegador: lo que escribes no se envía a un servidor. El código fuente es público.',
      'Lo que no puede hacer: cambiar el destino de un código impreso ni mostrar cuántas veces se escaneó.',
    ],
  },
  choose: {
    title: '¿Cuándo es mejor otra herramienta?',
    items: [
      'Necesitas cambiar el enlace después de imprimir: elige una herramienta con códigos dinámicos, como Canva o un plan de pago de Bitly, y mira qué pasa con ellos si dejas de pagar.',
      'Quieres estadísticas de escaneo: las tienen los planes de pago de Bitly y Canva Business o Enterprise.',
      'Diseñas el cartel o folleto completo: Adobe Express y Canva ponen el código directamente en el diseño.',
      'Tu contenido no cambia, o lleva a una página que controlas: basta un código estático gratuito, de QRevermore o de otra herramienta.',
    ],
  },
  others: 'Qué ofrecen los demás generadores',
  cta: 'Crear un código QR gratis',
  facts: {
    'adobe-free':
      'Gratis, y sus códigos no caducan. Son estáticos: una dirección nueva exige un código nuevo.',
    'adobe-files': 'Descarga en PNG, JPEG o PDF, con tus colores y tu logo.',
    'bitly-free': 'El plan gratuito da 2 códigos QR al mes, con escaneos ilimitados.',
    'bitly-paid':
      'Los códigos gratuitos se descargan en PNG, JPEG o SVG. Añadir un logo, cambiar el destino y ver estadísticas exige un plan de pago.',
    'canva-dynamic': 'Crea códigos estáticos, y dinámicos cuyo enlace se puede cambiar después.',
    'canva-files': 'Guarda el código en PNG, JPG, SVG o PDF.',
    'canva-paid':
      'Sustituir el logo de Canva por tu icono y ver estadísticas de escaneo exige Canva Business o Enterprise.',
    'goqr-files': 'Descarga en PNG, JPG, GIF, SVG, EPS o PDF.',
    'goqr-data':
      'Declara que no analiza los códigos creados en su web y que guarda las imágenes unos 30 segundos.',
    'qrcg-static': 'Los códigos estáticos básicos son gratis, no piden cuenta y no caducan.',
    'qrcg-files': 'Sin cuenta, la descarga es un JPG. Para PNG, SVG y EPS hace falta una.',
    'qrcg-trial':
      'Los códigos dinámicos van con una prueba de 14 días. Al terminar, se desactivan y dejan de llevar a tu página.',
    'monkey-free': 'Los códigos estáticos son gratis, también para empresas, y no caducan.',
    'monkey-files':
      'Descarga en PNG, SVG, PDF o EPS. Los archivos PDF y EPS no llevan el logo ni el diseño.',
  },
};
