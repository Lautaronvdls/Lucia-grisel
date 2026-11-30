import aboutStudyImg from '../assets/images/about_study_still_life_1796058166692.jpg';
import onlineSessionImg from '../assets/images/online_session_calm_1796058170082.jpg';
import presencialSpaceImg from '../assets/images/presencial_chacras_space_1796058167735.jpg';

export interface ConsultationNeed {
  id: string;
  number: string;
  label: string;
  description: string;
}

export interface ModalityOption {
  id: 'online' | 'presencial';
  label: string;
  title: string;
  description: string;
  detail: string;
  imageSrc: string;
  imageAlt: string;
}

export const PRACTICE_IDENTITY = {
  name: 'Lucía Grisel Molina',
  shortDiscipline: 'Psicología Clínica',
  profession: 'Psicóloga Clínica y Psicoterapeuta',
  degree: 'Universidad de Buenos Aires (UBA)',
  locationShort: 'Chacras de Coria, Mendoza',
  locationFull: 'Chacras de Coria, Luján de Cuyo, Mendoza',
  streetAddressFull: 'México 7984, M5504 Luján de Cuyo, Mendoza, Argentina',
  phoneDisplay: '+54 9 11 5403-3127',
  phoneHref: 'tel:+5491154033127',
  whatsappNumber: '5491154033127',
  whatsappDefaultMessage:
    'Hola Lucía, quisiera recibir información sobre las consultas psicológicas.',
  /**
   * DATOS PENDIENTES DE CONFIRMACIÓN ANTES DE PUBLICAR:
   * - Fotografía real de Lucía para Hero y sección Conocer a Lucía.
   * - Verificar que México 7984, M5504 Luján de Cuyo, Mendoza corresponda al consultorio antes de publicar.
   * - Honorarios vigentes ($50.000 ARS) no publicados hasta confirmar.
   * - Verificar recepción activa de WhatsApp en +54 9 11 5403-3127.
   */
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? PRACTICE_IDENTITY.whatsappDefaultMessage;
  return `https://wa.me/${PRACTICE_IDENTITY.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const NAVIGATION_ITEMS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Motivos', href: '#motivos' },
  { label: 'Sobre mí', href: '#sobre-mi' },
  { label: 'Modalidades', href: '#modalidades' },
  { label: 'Ubicación', href: '#ubicacion' },
  { label: 'Contacto', href: '#contacto' },
] as const;

export const HERO_CONTENT = {
  eyebrow: 'Lucía Grisel Molina · Psicología Clínica',
  headline: 'Un espacio para volver a escucharte.',
  description:
    'Un espacio terapéutico para comprender lo que te sucede, poner en palabras aquello que te preocupa y encontrar nuevas formas de transitar tu historia.',
  primaryCta: 'Solicitar una consulta',
  secondaryCta: 'Conocer mi enfoque',
  footerLine: 'Atención online y presencial · Adolescentes desde 16 años y adultos',
  imageSrc: '/assets/aistudio/unnamed__1__57dc785f.jpg',
  imageAlt: 'Retrato de Lucía Grisel Molina, Psicóloga Clínica',
  imageCaption: 'Lucía Grisel Molina · Psicóloga Clínica (UBA)',
} as const;

export const NEED_SECTION_CONTENT = {
  eyebrow: 'Motivos de consulta',
  title: 'A veces, poner en palabras lo que nos pasa es el primer paso.',
  ctaLabel: 'Consultar por mi situación',
  items: [
    {
      id: 'ansiedad',
      number: '01',
      label: 'Ansiedad y angustia',
      description:
        'Cuando la inquietud constante, el pensamiento acelerado o una sensación de desborde dificultan descansar y habitar el presente, la terapia ofrece un lugar para escuchar qué expresa ese malestar.',
    },
    {
      id: 'relaciones',
      number: '02',
      label: 'Relaciones y vínculos',
      description:
        'Acompañamiento para revisar escenas que se repiten en la pareja, la familia o los lazos cercanos, y abrir preguntas sobre cómo elegís vincularte y cuidarte.',
    },
    {
      id: 'duelos',
      number: '03',
      label: 'Duelos y pérdidas',
      description:
        'Un espacio respetuoso para atravesar la partida de un ser querido, una separación o el cierre de una etapa importante, sin exigencias ni apuros externos.',
    },
    {
      id: 'estres',
      number: '04',
      label: 'Estrés y malestar emocional',
      description:
        'Momentos en los que el cansancio sostenido o las demandas cotidianas dejan poco margen para escucharte y reconocer tus propios tiempos y límites.',
    },
    {
      id: 'depresion',
      number: '05',
      label: 'Depresión',
      description:
        'Cuando aparecen el desgano, la tristeza persistente o la dificultad para encontrar sentido, construimos un acompañamiento sostenido, cercano y libre de juicios.',
    },
    {
      id: 'cambios-migracion',
      number: '06',
      label: 'Cambios personales y migración',
      description:
        'Transiciones vitales, desarraigo, adaptación cultural y preguntas identitarias que emergen al mudarse de país o comenzar una nueva etapa lejos de los afectos.',
    },
  ] as ConsultationNeed[],
};

export const ABOUT_CONTENT = {
  eyebrow: 'Conocer a Lucía',
  title: 'Un acompañamiento que respeta tu historia y tus tiempos.',
  paragraphs: [
    'Soy Lucía Grisel Molina, Psicóloga Clínica graduada de la Universidad de Buenos Aires (UBA).',
    'Mi trabajo se basa en la escucha, el respeto y la confidencialidad. Cuento con formación en psicoanálisis y actualización continua en temáticas vinculadas a la ansiedad, los duelos, los vínculos y el género.',
    'Trabajo desde una perspectiva que considera la singularidad de cada persona y de cada proceso terapéutico.',
  ],
  credentialsLine: [
    'Universidad de Buenos Aires',
    'Psicoterapia integrativa',
    'Psicoterapia psicoanalítica',
  ],
  migrationHighlight:
    'También acompaño a personas hispanohablantes que viven en otros países y atraviesan procesos de migración, desarraigo y adaptación cultural.',
  imageSrc: aboutStudyImg,
  imageAlt:
    'Escritorio luminoso con cuaderno abierto y taza de cerámica; espacio reservado para el retrato de Lucía Grisel Molina',
  imageCaption:
    'Espacio reservado para la fotografía real de Lucía Grisel Molina.',
} as const;

export const MODALITIES_CONTENT = {
  eyebrow: 'Cómo podemos trabajar',
  title: 'Dos modalidades con el mismo encuadre de cuidado.',
  ctaLabel: 'Solicitar una consulta',
  options: [
    {
      id: 'online',
      label: 'Modalidad 01',
      title: 'Online',
      description:
        'Un espacio terapéutico desde donde estés, para personas hispanohablantes.',
      detail:
        'Sesiones individuales por videollamada en un entorno privado, pensadas para quienes residen en Argentina o en el exterior.',
      imageSrc: onlineSessionImg,
      imageAlt:
        'Rincón tranquilo de estudio preparado para sesiones terapéuticas online por videollamada',
    },
    {
      id: 'presencial',
      label: 'Modalidad 02',
      title: 'Presencial',
      description:
        'Consultorio en Chacras de Coria, Luján de Cuyo, Mendoza.',
      detail:
        'Encuentros individuales cara a cara en un consultorio reservado y sereno en Luján de Cuyo.',
      imageSrc: presencialSpaceImg,
      imageAlt:
        'Consultorio presencial luminoso con sillones de lino natural en Chacras de Coria, Mendoza',
    },
  ] as ModalityOption[],
};

export const LOCATION_CONTENT = {
  eyebrow: 'Ubicación',
  title: 'Encontranos en Chacras de Coria.',
  description:
    'Atención presencial en Luján de Cuyo, Mendoza. Un espacio para encontrarnos también de manera presencial.',
  address: 'México 7984, M5504 Luján de Cuyo, Mendoza, Argentina.',
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Mexico+7984%2C+Lujan+de+Cuyo%2C+Mendoza%2C+Argentina',
  directionsCta: 'Cómo llegar',
} as const;

export const CONVERSION_CONTENT = {
  eyebrow: 'Primer encuentro',
  title: 'Tu proceso puede comenzar con un primer mensaje.',
  description:
    'Si estás pensando en comenzar terapia, podés escribirme para conocer las modalidades de atención y consultar por un espacio.',
  ctaLabel: 'Consultar por WhatsApp',
  details: [
    'Atención online y presencial',
    'Chacras de Coria, Mendoza',
    'Consultas individuales',
  ],
} as const;
