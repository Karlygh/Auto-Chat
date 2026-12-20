import { Injectable } from '@angular/core';
import {
  FaqItem,
  FlowExample,
  PricingPlan,
  Step,
  Testimonial,
  UseCase,
} from '../models/content.models';

/** Todo el copy de la landing vive aquí: una sola fuente de verdad editable. */
@Injectable({ providedIn: 'root' })
export class ContentService {
  readonly hero = {
    eyebrow: 'Asistente virtual para WhatsApp',
    title: 'Convierte tu WhatsApp en un asistente que responde y agenda citas por ti.',
    subtitle:
      'Atención automática, citas sincronizadas con Google Calendar y más clientes para tu negocio, sin perder tiempo respondiendo mensajes.',
    primaryCta: 'Quiero automatizar mi WhatsApp',
    secondaryCta: 'Ver demo',
    trustLine: 'Sin conocimientos técnicos · Tu negocio mantiene el control · Datos protegidos',
  };

  readonly problems: string[] = [
    'Pierdes mensajes porque no puedes responder a tiempo.',
    'Te escriben fuera de horario y no puedes atender.',
    'Respondes siempre las mismas preguntas, todos los días.',
    'Pierdes citas por desorganización o doble reserva.',
    'Vives pendiente del teléfono y eso frena tu negocio.',
    'Tu competencia responde más rápido que tú.',
  ];

  readonly solution = {
    eyebrow: 'La solución',
    title: 'No es solo un chat automático: es un asistente que entiende, responde y organiza tu agenda.',
    points: [
      'Respuestas automáticas a las preguntas de tus clientes.',
      'Atención disponible más allá del horario comercial.',
      'Recoge nombre, teléfono y motivo antes de la cita.',
      'Agenda citas automáticamente según tu disponibilidad.',
      'Se conecta con Google Calendar: lo que entra por WhatsApp aparece en tu PC.',
      'Reduce ausencias, olvidos y citas perdidas.',
    ],
  };

  readonly steps: Step[] = [
    { order: 1, title: 'El cliente escribe por WhatsApp', description: 'Una pregunta, una duda o una solicitud de cita.' },
    { order: 2, title: 'El asistente responde al instante', description: 'Con la información real de tu negocio: servicios, precios, horarios, ubicación.' },
    { order: 3, title: 'Recoge los datos del cliente', description: 'Nombre, teléfono y servicio deseado, con una conversación natural.' },
    { order: 4, title: 'Consulta disponibilidad y agenda', description: 'Solo ofrece huecos libres; nunca duplica tu agenda.' },
    { order: 5, title: 'La cita aparece en Google Calendar', description: 'Creada y actualizada en tiempo real.' },
    { order: 6, title: 'Tú lo ves desde tu ordenador', description: 'Sin hacer nada manual. Tú sigues teniendo el control total.' },
  ];

  readonly benefits: { title: string; text: string; detail: string }[] = [
    {
      title: 'Responde en segundos',
      text: 'Cada mensaje recibe atención inmediata, de día y de noche.',
      detail: 'El asistente contesta al momento con la información real de tu negocio: servicios, precios, horarios y ubicación.',
    },
    {
      title: 'Atiende fuera de horario',
      text: 'Tu negocio sigue captando clientes cuando has cerrado la persiana.',
      detail: 'Los mensajes de madrugada o en festivo quedan respondidos y listos para convertirse en cita al abrir.',
    },
    {
      title: 'Ahorra horas cada semana',
      text: 'Menos mensajes repetitivos, más tiempo para lo importante.',
      detail: 'El asistente asume las conversaciones rutinarias: tú solo intervienes cuando hace falta una persona.',
    },
    {
      title: 'Agenda sin esfuerzo',
      text: 'Las citas entran solas en tu calendario, ordenadas y confirmadas.',
      detail: 'Consulta tu disponibilidad real y crea la cita en Google Calendar sin riesgo de dobles reservas.',
    },
    {
      title: 'Menos ausencias',
      text: 'Recordatorios automáticos que reducen los “se me olvidó”. ',
      detail: 'Confirmación al agendar y recordatorio automático por WhatsApp antes de cada cita.',
    },
    {
      title: 'Imagen profesional',
      text: 'Coherente con tu marca, en cada conversación.',
      detail: 'Un tono cuidado y consistente en cada mensaje, sin errores, prisas ni respuestas copiadas.',
    },
    {
      title: 'Más mensajes convertidos',
      text: 'Quien pregunta hoy puede reservar hoy, no mañana.',
      detail: 'Cada consulta recibe una propuesta de cita en el momento: menos clientes que se enfrían esperando.',
    },
    {
      title: 'Agenda organizada',
      text: 'Visibilidad total desde tu ordenador, sin doble trabajo.',
      detail: 'Todo lo hablado por WhatsApp queda reflejado en el calendario de tu PC, ordenado y al día.',
    },
  ];

  readonly features: string[] = [
    'Respuestas automáticas a preguntas frecuentes',
    'Asistente entrenado con la información de tu negocio',
    'Atención personalizada según el tipo de servicio',
    'Recomienda servicios según lo que pregunta el cliente',
    'Recogida de datos antes de agendar',
    'Agendado de citas con disponibilidad real',
    'Sincronización total con Google Calendar',
    'Cambios visibles al instante en tu ordenador / PC',
    'Confirmaciones y recordatorios automáticos',
    'Reprogramar o cancelar citas por WhatsApp',
    'Derivación a una persona real cuando hace falta',
    'Panel simple para revisar conversaciones y reservas',
    'Adaptado al tono de tu marca',
  ];

  readonly useCases: UseCase[] = [
    { sector: 'Clínicas dentales', icon: '🦷', benefit: 'Agendan citas y recuerdan consultas sin llamadas.' },
    { sector: 'Estética y peluquería', icon: '💇‍♀️', benefit: 'Responden dudas de tratamientos y reservan sesión.' },
    { sector: 'Fisioterapia y psicología', icon: '🧘', benefit: 'Gestionan sesiones con discreción y puntualidad.' },
    { sector: 'Asesorías y abogados', icon: '📁', benefit: 'Filtran consultas y agendan reuniones con datos previos.' },
    { sector: 'Gimnasios y nutrición', icon: '💪', benefit: 'Organizan clases de prueba y horarios sin llamadas.' },
    { sector: 'Talleres y veterinarias', icon: '🔧', benefit: 'Reciben solicitudes y colocan citas en la agenda del PC.' },
    { sector: 'Academias y consultores', icon: '🎓', benefit: 'Convierten interesados en matrículas el mismo día.' },
    { sector: 'Cualquier negocio con cita previa', icon: '📅', benefit: 'Atiende mejor sin contratar más personal.' },
  ];

  /** Flujos visuales: ejemplos simulados de cómo actúa la IA (cita y consulta). */
  readonly flowExamples: FlowExample[] = [
    {
      id: 'dental',
      label: 'Ejemplo 1',
      sector: 'Clínica dental · Reserva de cita',
      nodes: [
        {
          kind: 'client',
          title: 'Cliente · WhatsApp',
          text: '«Hola, ¿tenéis hueco el martes por la mañana?»',
          icon: '',
        },
        {
          kind: 'ai',
          title: 'Auto-Chat responde en 3 segundos',
          text: 'Con los horarios y servicios reales de tu clínica.',
          icon: 'M13 2 3 14h7l-1 8 10-12h-7l1-8Z',
        },
        {
          kind: 'data',
          title: 'Pide nombre y teléfono',
          text: 'En la propia conversación, sin formularios.',
          icon: 'M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm0 2c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5Z',
        },
        {
          kind: 'cal',
          title: 'Reserva el martes 10:30',
          text: 'Solo huecos libres: nunca doble cita.',
          icon: 'M7 2v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2H7Zm12 8v10H5V10h14Z',
        },
        {
          kind: 'pc',
          title: 'Lo ves en tu Google Calendar',
          text: 'Sincronizado al instante en tu ordenador.',
          icon: 'M3 4h18v12H3V4Zm2 2v8h14V6H5Zm4 12h6v2H9v-2Z',
        },
      ],
    },
    {
      id: 'cocina',
      label: 'Ejemplo 2',
      sector: 'Restaurante · Consulta de horario',
      nodes: [
        {
          kind: 'client',
          title: 'Cliente · WhatsApp',
          text: '«¿A qué hora cierra la cocina hoy?»',
          icon: '',
        },
        {
          kind: 'ai',
          title: 'Auto-Chat responde al instante',
          text: '«Hoy la cocina cierra a las 23:00. ¿Te reservo mesa?»',
          icon: 'M13 2 3 14h7l-1 8 10-12h-7l1-8Z',
        },
        {
          kind: 'data',
          title: 'Pide nombre y comensales',
          text: 'Convierte la duda en una reserva en el mismo chat.',
          icon: 'M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm0 2c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5Z',
        },
        {
          kind: 'cal',
          title: 'Reserva mesa a las 22:00',
          text: 'Con tu disponibilidad real de mesas y turnos.',
          icon: 'M7 2v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2H7Zm12 8v10H5V10h14Z',
        },
        {
          kind: 'pc',
          title: 'Lo ves en tu Google Calendar',
          text: 'La reserva entra sola en la agenda del negocio.',
          icon: 'M3 4h18v12H3V4Zm2 2v8h14V6H5Zm4 12h6v2H9v-2Z',
        },
      ],
    },
  ];

  readonly controlNote =
    'Tú tienes el control: el responsable puede interrumpir al asistente cuando quiera y escribir él mismo al cliente.';

  readonly plans: PricingPlan[] = [
    {
      id: 'mensual',
      name: 'Plan Mensual',
      tagline: 'Para empezar sin compromiso',
      price: '69 €',
      priceHint: 'al mes, sin permanencia',
      highlighted: false,
      cta: 'Lo quiero mes a mes',
      features: [
        { label: 'Respuestas automáticas 24/7 con la info de tu negocio', included: true },
        { label: 'Agendado de citas y sincronización con Google Calendar', included: true },
        { label: 'Confirmaciones, recordatorios y reprogramaciones', included: true },
        { label: 'Licencias de ManyChat y WhatsApp incluidas en la cuota', included: true },
        { label: 'Mantenimiento y soporte, sin permanencia', included: true },
      ],
    },
    {
      id: 'anual',
      name: 'Plan Anual',
      tagline: 'El precio más bajo, pagando un año por adelantado',
      price: '60 €',
      priceHint: 'al mes · facturado anual (720 €/año)',
      highlighted: true,
      cta: 'Lo quiero con el plan anual',
      features: [
        { label: 'Respuestas automáticas 24/7 con la info de tu negocio', included: true },
        { label: 'Agendado de citas y sincronización con Google Calendar', included: true },
        { label: 'Confirmaciones, recordatorios y reprogramaciones', included: true },
        { label: 'Licencias de ManyChat y WhatsApp incluidas en la cuota', included: true },
        { label: 'Precio bloqueado 12 meses: ahorras 108 €', included: true },
      ],
    },
  ];

  readonly setupNote =
    'La instalación (139 €, pago único) es igual en ambos planes: configuramos el asistente con la información de tu negocio y lo probamos contigo antes de activarlo.';

  readonly testimonials: Testimonial[] = [
    {
      quote:
        'Antes contestaba a las 23h desde la cama. Ahora la cita ya está hecha cuando abro el ordenador por la mañana.',
      author: 'Demo · Clínica dental',
      business: 'Clínica sonría (ejemplo)',
    },
    {
      quote:
        'Recuperé las tardes para clientas. El asistente resuelve dudas de tratamientos y reserva sola.',
      author: 'Demo · Centro de estética',
      business: 'Estudio Aurora (ejemplo)',
    },
    {
      quote:
        'Las consultas llegan filtradas con nombre, teléfono y motivo. Mi agenda del PC nunca estuvo tan limpia.',
      author: 'Demo · Asesoría',
      business: 'Despacho aliado (ejemplo)',
    },
  ];

  readonly stats = [
    { value: '-90%', label: 'tiempo de respuesta media' },
    { value: '24/7', label: 'atención sin estar delante' },
    { value: '+35%', label: 'mensajes convertidos en citas*' },
    { value: '0', label: 'copiar/pegar entre apps' },
  ];

  readonly faqs: FaqItem[] = [
    { question: '¿Necesito conocimientos técnicos?', answer: 'No. Nosotros configuramos todo contigo, con lenguaje claro. Tú solo apruebas las respuestas y marcas tu disponibilidad.' },
    { question: '¿Sirve para mi negocio?', answer: 'Si trabajas con citas o consultas por WhatsApp, sí: clínicas, estética, asesorías, talleres, gimnasios, despachos… Lo adaptamos a tu sector y tu tono.' },
    { question: '¿Se conecta con mi Google Calendar?', answer: 'Sí. El asistente lee tu disponibilidad y escribe las citas directamente en tu Google Calendar, en tiempo real.' },
    { question: '¿Puedo verlo desde mi ordenador?', answer: 'Sí. Cada cambio hecho por WhatsApp se refleja al instante en el calendario de tu PC, donde ya gestionas tu agenda.' },
    { question: '¿Qué pasa si el cliente necesita hablar con una persona real?', answer: 'El asistente detecta cuando conviene parar y deriva la conversación a ti o a tu equipo, con el resumen de lo hablado.' },
    { question: '¿Cuánto tarda la implementación?', answer: 'Normalmente entre 3 y 7 días: recogemos tu información, entrenamos al asistente, lo probamos juntos y lo activamos.' },
    { question: '¿Funciona con WhatsApp Business?', answer: 'Sí, está pensado para el número de empresa que ya usas. No necesitas cambiar de número ni de hábitos.' },
    { question: '¿Puedo editar las respuestas?', answer: 'Por supuesto. Tu contenido vive en un panel simple: cambias textos, horarios o servicios cuando quieras.' },
    { question: '¿Qué ocurre si el cliente quiere cambiar una cita?', answer: 'Puede reprogramar o cancelar por WhatsApp; tu Google Calendar se actualiza solo y liberamos el hueco.' },
    { question: '¿El servicio cumple con la privacidad de datos?', answer: 'Sí. Tratamos los datos mínimos necesarios, con alojamiento seguro, confidencialidad y control siempre en manos del negocio.' },
  ];

  readonly finalCta = {
    title: 'Empieza a atender y agendar clientes sin estar pegado al móvil.',
    text: 'Solicita una demo gratuita y descubre cómo tu WhatsApp puede trabajar por tu negocio.',
    primary: 'Solicitar demo',
    secondary: 'Hablar por WhatsApp',
  };
}
