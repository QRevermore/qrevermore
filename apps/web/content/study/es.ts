import type { StudyContent } from './types.ts';

export const es: StudyContent = {
  title: 'Códigos QR tras una prueba gratis: el test',
  description:
    'Siete herramientas, un código QR creado en cada prueba gratuita y escaneado de nuevo al terminar: el método, las fechas, una tabla y los datos.',
  h1: '¿Qué pasa con un código QR tras la prueba gratuita?',
  intro:
    'Algunas herramientas ofrecen una prueba gratuita, y los códigos creados en ella pueden cambiar cuando termina. Para saber qué ve una persona, creamos un código en cada herramienta y lo escaneamos de nuevo después de la prueba.',
  disclosure:
    'Somos los creadores de QRevermore, un generador gratuito que solo hace códigos estáticos: tenlo en cuenta al leer esta página. Da hechos y fechas, sin puntuaciones. Las herramientas cuyos códigos siguen funcionando aparecen exactamente igual que las demás.',
  pending:
    'En preparación: todavía no se ha vuelto a escanear ningún código, así que esta página no tiene resultados.',
  chosen: {
    title: '¿Qué herramientas, y cómo se eligieron?',
    paragraphs: [
      'La lista se cerró el 28 de diciembre de 2026, antes de crear ningún código. Una herramienta está en ella si su propio sitio, leído ese día, ofrece una prueba gratuita con códigos dinámicos y dice que no hace falta tarjeta o que no se cobra nada sin suscribirse.',
      'QR.io quedó fuera: las páginas que leímos no dicen ninguna de las dos cosas. Si una herramienta pide una tarjeta al registrarse, se quita de la lista y esta página lo dice.',
    ],
  },
  method: {
    title: '¿Cómo se hace la prueba?',
    items: [
      'Una cuenta nueva por herramienta, en prueba gratuita y sin pagar. Un código dinámico por herramienta, con los ajustes predeterminados.',
      'Todos los códigos llevan a nuestra página de inicio, con el nombre de la herramienta en la dirección: https://qrevermore.com/?trial=…',
      'El primer día leemos qué contiene el código, nuestra dirección o una de la herramienta que redirige a ella, y comprobamos que abre nuestra página. Se anota el final de la prueba que muestra la cuenta.',
      'Los códigos se crean hasta el 5 de enero de 2027 y se escanean de nuevo el 20 de enero de 2027, cuando han terminado todas las pruebas, con el mismo teléfono. Si una prueba termina más tarde, su código se escanea al día siguiente.',
      'Anotamos lo que muestra el teléfono, con la fecha, y guardamos capturas fechadas de la cuenta y de cada escaneo. Están disponibles si se piden.',
    ],
  },
  results: {
    title: 'Resultados',
    tool: 'Herramienta',
    trial: 'Prueba anunciada',
    says: 'Lo que la herramienta dice que pasa después',
    kind: 'Qué contiene el código',
    created: 'Creado el',
    scanned: 'Escaneado de nuevo el',
    outcome: 'Lo que mostró el teléfono',
    unknown: 'Aún no se sabe',
    source: 'Fuente',
    checked: 'leída el {date}',
    csv: 'Descargar los resultados en bruto (CSV)',
  },
  limits: {
    title: 'Lo que esta prueba no muestra',
    items: [
      'Un código por herramienta, un teléfono, un país: otra cuenta u otro día pueden dar otro resultado.',
      'Solo el estado del día del escaneo. Un código que funciona ese día puede dejar de hacerlo después, y una herramienta puede cambiar sus reglas.',
      'Solo las pruebas gratuitas: no se prueban los planes de pago ni los planes gratuitos sin prueba.',
      'Un código estático contiene la propia dirección y no necesita ningún servicio: esto no le afecta.',
    ],
  },
  corrections: {
    title: '¿Un error?',
    text: 'Escribe a {email} con la página o la captura que lo muestra. Cada corrección aparece aquí con su fecha.',
    none: 'Ninguna corrección por ahora.',
  },
  says: {
    stops: 'Los códigos dinámicos dejan de funcionar si no te suscribes.',
    screen:
      'Los códigos siguen funcionando, tras una pantalla de la herramienta de unos 3 segundos.',
    limited:
      'La cuenta pasa al plan gratuito. Los códigos más recientes se pausan si hay más de los que permite.',
    twoWithAds: 'Hasta dos códigos dinámicos siguen activos, con publicidad.',
  },
  kind: {
    static: 'Nuestra dirección',
    redirect: 'Una dirección de la herramienta, que redirige',
  },
  outcome: {
    opens: 'Nuestra página',
    screenFirst: 'Una página de la herramienta y luego la nuestra',
    toolPage: 'Una página de la herramienta en lugar de la nuestra',
    nothing: 'Un error, o nada',
  },
};
