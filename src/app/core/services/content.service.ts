import { Injectable } from '@angular/core';
import {
  FaqItem,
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

  readonly benefits: { title: string; text: string }[] = [
    { title: 'Responde en segundos', text: 'Cada mensaje recibe atención inmediata, de día y de noche.' },
    { title: 'Atiende fuera de horario', text: 'Tu negocio sigue captando clientes cuando has cerrado la persiana.' },
    { title: 'Ahorra horas cada semana', text: 'Menos mensajes repetitivos, más tiempo para lo importante.' },
    { title: 'Agenda sin esfuerzo', text: 'Las citas entran solas en tu calendario, ordenadas y confirmadas.' },
    { title: 'Menos ausencias', text: 'Recordatorios automáticos que reducen los “se me olvidó”. ' },
    { title: 'Imagen profesional', text: 'Coherente con tu marca, en cada conversación.' },
    { title: 'Más mensajes convertidos', text: 'Quien pregunta hoy puede reservar hoy, no mañana.' },
    { title: 'Agenda organizada', text: 'Visibilidad total desde tu ordenador, sin doble trabajo.' },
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

  readonly plans: PricingPlan[] = [
    {
      id: 'basico',
      name: 'Básico',
      tagline: 'Para negocios que empiezan',
      priceHint: 'cuota mensual',
      highlighted: false,
      cta: 'Empezar con Básico',
      features: [
        { label: 'Asistente de preguntas frecuentes', included: true },
        { label: 'Captación de datos del cliente', included: true },
        { label: 'Información de servicios, horarios y precios', included: true },
        { label: 'Agendado automático + Google Calendar', included: false },
        { label: 'Recordatorios y seguimiento', included: false },
        { label: 'Panel de control y soporte prioritario', included: false },
      ],
    },
    {
      id: 'profesional',
      name: 'Profesional',
      tagline: 'Para negocios que viven de citas',
      priceHint: 'cuota mensual',
      highlighted: true,
      cta: 'Elegir Profesional',
      features: [
        { label: 'Todo lo del plan Básico', included: true },
        { label: 'Agendado automático de citas', included: true },
        { label: 'Conexión en tiempo real con Google Calendar', included: true },
        { label: 'Confirmaciones y visible desde tu PC', included: true },
        { label: 'Derivación a persona real', included: true },
        { label: 'Panel de control avanzado', included: false },
      ],
    },
    {
      id: 'premium',
      name: 'Premium',
      tagline: 'Para automatizar de verdad',
      priceHint: 'cuota mensual',
      highlighted: false,
      cta: 'Hablar por WhatsApp',
      features: [
        { label: 'Todo lo del plan Profesional', included: true },
        { label: 'Recordatorios anti-ausencia', included: true },
        { label: 'Seguimiento de clientes y reprogramación', included: true },
        { label: 'Panel completo de conversaciones y reservas', included: true },
        { label: 'Mejoras continuas del asistente', included: true },
        { label: 'Soporte prioritario', included: true },
      ],
    },
  ];

  readonly setupNote =
    'Todos los planes incluyen una implementación inicial: configuramos el asistente con la información de tu negocio y lo probamos contigo antes de activarlo.';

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
      business: 'Estudio nude (ejemplo)',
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
