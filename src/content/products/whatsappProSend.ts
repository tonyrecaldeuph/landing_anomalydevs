import type { ProductPageContent } from './telegramProSend';
import { projects, WHATSAPP_PRO_BESTPC_ZIP_NAME, WHATSAPP_PRO_VERSION, WHATSAPP_PRO_ZIP_NAME } from '../projects';
import contactosImage from '../../assets/products/whatsapp-pro-send/01-contactos.png';
import mensajeImage from '../../assets/products/whatsapp-pro-send/02-mensaje.png';
import resumenImage from '../../assets/products/whatsapp-pro-send/04-resumen.png';
import historialImage from '../../assets/products/whatsapp-pro-send/05-historial.png';
import licenciaImage from '../../assets/products/whatsapp-pro-send/06-licencia.png';

const whatsappProject = projects.find((project) => project.id === 'whatsapp-pro-send');

function resolveDownload(): { href: string; label: string; note: string } {
  if (whatsappProject?.download) {
    return whatsappProject.download;
  }
  return { href: `/files/${WHATSAPP_PRO_ZIP_NAME}`, label: 'Descargar', note: `v${WHATSAPP_PRO_VERSION} · Requiere licencia` };
}

export const whatsappProSendPage: ProductPageContent = {
  slug: 'whatsappprosend',
  name: 'WhatsAppProSend',
  kicker: 'Extensión de Chrome · WhatsApp Web',
  tagline: 'Campañas masivas por WhatsApp desde tu propia sesión de WhatsApp Web, sin celulares ni cable.',
  summary:
    'WhatsAppProSend es una extensión para Chrome que envía campañas desde la sesión de ' +
    'WhatsApp Web que ya tienes enlazada en el navegador. No hay celulares conectados por USB, ' +
    'puente que instalar ni cable: los mensajes salen por el socket de tu propia cuenta. Trae ' +
    'contactos desde Excel, cuota diaria por cuenta con arranque gradual, espera entre envíos, ' +
    'ventana horaria, detección de números sin WhatsApp, historial y reportes exportables. En ' +
    'esta versión envía solo texto y desde un número por perfil de Chrome.',
  download: resolveDownload(),
  downloadAlt: {
    href: `/files/${WHATSAPP_PRO_BESTPC_ZIP_NAME}`,
    label: 'Descargar BESTPC',
    note: `v${WHATSAPP_PRO_VERSION} BESTPC · Requiere licencia`,
  },
  features: [
    {
      title: 'Tu sesión de WhatsApp Web, sin celulares',
      text: 'La campaña sale desde la pestaña de web.whatsapp.com que ya tienes enlazada. Sin celulares conectados, sin cable USB, sin depuración y sin instalar ningún programa aparte de la extensión.',
    },
    {
      title: 'Nada se marca Enviado sin confirmación',
      text: 'Cada mensaje espera el acuse de WhatsApp antes de contarse como enviado. Si el acuse no llega, la fila queda en Error con el id del mensaje para revisarla en la conversación: nunca se da por enviado lo que WhatsApp no confirmó.',
    },
    {
      title: 'Cuota diaria con arranque gradual',
      text: 'Define el tope diario por cuenta (150 por defecto). Los primeros días la cuenta no sale al tope: el cupo sube 20, 30, 40, 60, 80, 100, 120 y 150 según las jornadas en las que ya envió. Lo que no entra queda Pendiente y se retoma.',
    },
    {
      title: 'Ritmo y ventana horaria',
      text: 'Entre mensaje y mensaje espera de 40 a 90 segundos al azar, y cada 11 envíos de la misma cuenta hace una pausa de 3 a 7 minutos. Solo envía entre 08:00 y 20:00; el resto queda Pendiente por horario. Lo que delata un robot no es la velocidad, es la regularidad.',
    },
    {
      title: 'Contactos desde Excel',
      text: 'Importa la base de campaña y arma el mensaje con las columnas de tu archivo. Hay dos versiones del mismo release: la normal para el formato base de la telco y la BESTPC para el archivo de tres columnas (TELEFONO, NOMBRE CLIENTE, VALOR EN MORA).',
    },
    {
      title: 'Detección automática «Sin WhatsApp»',
      text: 'El número que no tiene cuenta de WhatsApp, o que no es válido, queda marcado Sin WhatsApp y no se reintenta.',
    },
    {
      title: 'Historial, resumen y reportes',
      text: 'Sigue el avance en vivo, revisa el resumen al terminar, exporta CSV o Excel y retoma desde el Historial solo los contactos pendientes.',
    },
  ],
  requirements: [
    'Computador con Google Chrome actualizado (también funciona en navegadores basados en Chromium).',
    'Un número de WhatsApp con su sesión enlazada en WhatsApp Web, en el mismo perfil de Chrome donde se instala la extensión.',
    'El celular de ese número con internet: WhatsApp Web deja de enviar si el teléfono queda sin conexión demasiado tiempo.',
    'Dejar abierta la pestaña de WhatsApp Web mientras dura la campaña. El panel de la extensión se puede cerrar; la pestaña no.',
    'Clave de licencia de WhatsAppProSend provista por AnomalyDevs.',
  ],
  installSteps: [
    `Descomprime ${WHATSAPP_PRO_ZIP_NAME} en una carpeta fija de tu computador (por ejemplo, Documentos/WhatsAppProSend). No borres ni muevas esa carpeta después, porque Chrome la usa cada vez.`,
    'Si tu base de campaña es el archivo de tres columnas de BEST PC, descomprime en su lugar el zip BESTPC de esta misma página. Instala solo una de las dos versiones.',
    'Abre en Chrome la dirección chrome://extensions',
    'Activa arriba a la derecha la opción «Modo de desarrollador».',
    'Pulsa el botón «Cargar descomprimida» (Load unpacked).',
    'Elige la carpeta donde descomprimiste el archivo: debe ser la que contiene manifest.json. Pulsa «Seleccionar carpeta».',
    'Fija WhatsAppProSend en la barra de Chrome con el icono de piezas (Extensiones).',
    'Abre https://web.whatsapp.com/ y enlaza tu número escaneando el código QR. Si la pestaña ya estaba abierta de antes, recárgala: la extensión se inyecta al cargar la página.',
  ],
  access: {
    heading: 'Activar la licencia',
    ctaLabel: 'Solicitar licencia',
    ctaHref: '/#contacto',
    steps: [
      'Pulsa el icono de WhatsAppProSend en la barra de Chrome.',
      'Abre la sección «Licencia».',
      'Pega tu clave (formato parecido a ANOMALYDEVS-XXXX-XXXX-XXXX).',
      'Pulsa «Activar». Sin licencia válida no se pueden enviar campañas.',
    ],
    image: licenciaImage,
    imageAlt: 'Ventana de licencia de WhatsAppProSend con el campo de clave y el botón Activar',
  },
  usageSteps: [
    {
      title: 'Importa tus contactos',
      text: 'Abre la extensión y carga tu base de campaña con «Importar contactos» (Excel). La versión normal lee el formato base de la telco; la BESTPC, el archivo de tres columnas. Los números de 9 dígitos se convierten solos al código de país.',
      image: contactosImage,
      imageAlt: 'Lista de contactos importados en el panel de WhatsAppProSend con teléfono y datos del cliente',
    },
    {
      title: 'Redacta el mensaje',
      text: 'Escribe el texto con variables {{Columna}} y variantes {a|b}. Esta versión envía solo texto: una campaña con imagen se rechaza sin enviar nada.',
      image: mensajeImage,
      imageAlt: 'Editor del mensaje con variables, variantes y vista previa de WhatsAppProSend',
    },
    {
      title: 'Abre WhatsApp Web y elige la cuenta',
      text: 'Pulsa «Abrir WhatsApp Web» (abre o recarga la pestaña) y escanea el QR si aún no enlazaste el número. Luego pulsa «Buscar cuentas»: aparece tu propio número. Actívalo y fija el tope diario (150 por defecto).',
    },
    {
      title: 'Envía y sigue el avance',
      text: 'Pulsa «Enviar ahora». La campaña corre dentro de la pestaña de WhatsApp Web: puedes cerrar el panel de la extensión, pero no la pestaña. Cada mensaje espera de 40 a 90 segundos y cada 11 envíos hay una pausa de 3 a 7 minutos.',
    },
    {
      title: 'Revisa el resumen y exporta',
      text: 'Al terminar verás el resumen con enviados, sin WhatsApp, pendientes, errores y los que quedaron para revisar. Descarga los resultados en CSV o Excel y usa «Retomar envío» para continuar solo con lo pendiente.',
      image: resumenImage,
      imageAlt: 'Modal de campaña finalizada de WhatsAppProSend con conteo por estado y botones de exportación',
    },
    {
      title: 'Consulta el historial y retoma',
      text: 'Cada campaña queda en el Historial con su desglose. Al retomar, los contactos que quedaron a mitad de envío se comprueban contra la conversación antes de reenviar, para no mandar dos veces la misma cobranza.',
      image: historialImage,
      imageAlt: 'Historial de campañas de WhatsAppProSend con desglose por estado y botón para retomar',
    },
  ],
  results: [
    {
      status: 'Enviado',
      text: 'Marca verde: WhatsApp confirmó el mensaje con su acuse de recibo. Sin ese acuse ninguna fila queda en Enviado.',
    },
    {
      status: 'Sin WhatsApp',
      text: 'Círculo gris: ese número no tiene cuenta de WhatsApp o no es válido. No se reintenta.',
    },
    {
      status: 'Pendiente',
      text: 'Reloj: se agotó la cuota diaria de la cuenta o la campaña quedó fuera de la ventana de 08:00 a 20:00. Retoma otro día desde el Historial.',
    },
    {
      status: 'Revisar',
      text: 'Triángulo ámbar: la campaña se cortó justo mientras salía ese mensaje. Al retomar se busca el texto en la conversación: si está, pasa a Enviado; si no, se reenvía. Lo que no se pudo decidir queda para que lo revises a mano.',
    },
    {
      status: 'Error',
      text: 'Cruz roja: no se pudo enviar, o el mensaje salió sin que llegara el acuse. En ese caso la fila trae el id del mensaje para revisar la conversación; no se reintenta solo, justamente para no duplicar la cobranza.',
    },
  ],
  tips: [
    'Respeta el tope diario y la espera entre envíos: enviar de más desde una cuenta es lo que termina en bloqueo del número.',
    'Automatizar envíos masivos va contra las condiciones de uso de WhatsApp y el número puede ser bloqueado. Usa cuentas destinadas a este fin y contactos que hayan dado su consentimiento.',
    'Los primeros días el cupo es más bajo a propósito (20, 30, 40 y así hasta 150): una cuenta nueva que arranca mandando 150 mensajes es la que cae primero.',
    'Deja la pestaña de WhatsApp Web abierta y el celular con internet mientras dura la campaña.',
    'Esta versión envía solo texto. Si tu campaña incluye una imagen, quítala antes de iniciar.',
  ],
  faq: [
    {
      question: '¿Cuál descargo, la normal o la BESTPC?',
      answer:
        `Las dos son la misma versión ${WHATSAPP_PRO_VERSION}, con el mismo envío, la misma cuota y el mismo ` +
        'ritmo; solo cambia el formato del Excel de campaña. Descarga BESTPC si tu archivo trae ' +
        'tres columnas (TELEFONO, NOMBRE CLIENTE, VALOR EN MORA). Para el formato base de la ' +
        'telco (Nº CONTRATO, CÉDULA, MODELO, DIAS IMPAGO, TELEFONO 1), descarga la normal. ' +
        'Instala solo una de las dos: comparten id de extensión y la segunda reemplaza a la primera.',
    },
    {
      question: '«Sin cuentas detectadas»',
      answer:
        'Abre WhatsApp Web con el botón de la extensión y comprueba que tu número aparezca enlazado. ' +
        'Si la pestaña estaba abierta desde antes de instalar o actualizar la extensión, recárgala: ' +
        'sin recargar, la pestaña no tiene inyectado el código que la extensión necesita.',
    },
    {
      question: '¿Necesito conectar un celular por USB?',
      answer:
        'No. Esta versión envía desde la sesión de WhatsApp Web del navegador. No hay cable, ' +
        'depuración por USB, puente ni instalador aparte: solo la extensión y tu sesión enlazada. ' +
        'El celular sí tiene que seguir con internet, como con cualquier WhatsApp Web.',
    },
    {
      question: '¿Puedo enviar desde varios números a la vez?',
      answer:
        'No en esta versión: WhatsApp Web admite una sesión por perfil de Chrome, así que la ' +
        'campaña sale desde un número. La cuota y el reparto ya están preparados para sumar más ' +
        'números en el futuro sin rehacer nada.',
    },
    {
      question: '¿Envía imágenes, archivos o listas de difusión?',
      answer:
        'No. En esta versión solo se envía texto a contactos uno por uno. Una campaña con imagen ' +
        'se rechaza sin enviar nada, y las listas de difusión no están disponibles. Las variantes ' +
        'y variables del mensaje sí.',
    },
    {
      question: '¿Puedo cerrar el panel o la pestaña durante la campaña?',
      answer:
        'El panel de la extensión sí: la campaña corre dentro de la pestaña de WhatsApp Web y sigue ' +
        'sin el panel abierto. La pestaña no: si la cierras, la campaña se corta. Lo ya enviado queda ' +
        'guardado y se retoma desde el Historial.',
    },
    {
      question: '¿Por qué quedan contactos en Pendiente?',
      answer:
        'Se agotó la cuota diaria de la cuenta o la hora quedó fuera de la ventana de 08:00 a 20:00. ' +
        'La campaña queda en el Historial para retomarla con «Retomar envío».',
    },
    {
      question: '¿Qué significa «Revisar» en una fila?',
      answer:
        'La campaña se interrumpió justo mientras ese mensaje salía, así que no se sabe si llegó. ' +
        'Al retomar, la extensión busca el texto en la conversación: si está, la fila pasa a Enviado; ' +
        'si no está, se reenvía. Lo que no se pudo decidir queda marcado para que lo revises.',
    },
    {
      question: '¿La extensión dice que no hay licencia?',
      answer:
        'Revisa que pegaste la clave completa y pulsa Activar. Comprueba tu conexión a internet. Si cambiaste de computador, pide que registren el nuevo equipo.',
    },
    {
      question: '¿No encuentro la carpeta tras instalar?',
      answer:
        'Recuerda en qué carpeta descomprimiste el zip: Chrome la necesita siempre, no la borres ni la muevas.',
    },
  ],
  supportEmail: 'anomalydevsec@gmail.com',
};
