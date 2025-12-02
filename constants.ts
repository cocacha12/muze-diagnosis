import type { Question } from './types';
import { QuestionType } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 'nombre',
    section: 'Información del Solicitante',
    type: QuestionType.TEXT,
    text: '¡Hola! Para comenzar, ¿cuál es tu nombre y apellido?',
    placeholder: 'Ej: Javiera Gallardo',
  },
  {
    id: 'cargo',
    section: 'Información del Solicitante',
    type: QuestionType.TEXT,
    text: (answers) => `Un gusto, ${answers.nombre?.split(' ')[0]}. ¿Cuál es tu cargo o rol en la empresa?`,
    placeholder: 'Ej: Gerente de Operaciones',
  },
  {
    id: 'empresa',
    section: 'Información de la Empresa',
    type: QuestionType.TEXT,
    text: 'Perfecto. ¿Cómo se llama tu empresa?',
    placeholder: 'Ej: Muze AI Consulting',
  },
  {
    id: 'empleados',
    section: 'Información de la Empresa',
    type: QuestionType.CHOICE,
    text: '¿Qué tamaño tiene la empresa en cuanto a empleados?',
    options: ['1-10', '11-50', '51-200', '201-1000', '1000+'],
  },
  {
    id: 'tecnologias_ms',
    section: 'Información de la Empresa',
    type: QuestionType.CHOICE,
    text: '¿Tu empresa utiliza actualmente Microsoft 365 (Office 365)?',
    options: ['Sí, extensivamente', 'Sí, pero solo para correo y Office', 'No que yo sepa', 'Usamos otras plataformas (Google Workspace, etc.)']
  },
  {
    id: 'proceso_area',
    section: 'Procesos a Diagnosticar',
    type: QuestionType.CHOICE,
    text: 'Ahora, hablemos del desafío. ¿En qué área se encuentra el proceso que te gustaría mejorar?',
    options: ['Operaciones y Producción', 'Finanzas y Contabilidad', 'Ventas y Marketing', 'Recursos Humanos', 'TI y Soporte'],
  },
  {
    id: 'proceso_descripcion',
    section: 'Procesos a Diagnosticar',
    type: QuestionType.TEXTAREA,
    text: (answers) => `Entendido. Para el área de ${answers.proceso_area}, ¿podrías describir brevemente el proceso que quieres automatizar?`,
    placeholder: 'Ej: Generación de reportes de calidad, aprobaciones de compra, consolidación de datos regulatorios...',
  },
  {
    id: 'dolor_principal',
    section: 'Problemas y Objetivos',
    type: QuestionType.CHOICE,
    text: '¿Y cuál dirías que es el principal problema o "dolor" que este proceso genera?',
    options: [
      'Toma demasiado tiempo completarlo',
      'Es propenso a errores humanos',
      'Falta de visibilidad y trazabilidad',
      'Consume demasiados recursos (personal, licencias)',
      'Genera cuellos de botella para otras áreas'
    ],
  },
  {
    id: 'dolor_detalle',
    section: 'Problemas y Objetivos',
    type: QuestionType.TEXTAREA,
    text: 'Gracias. ¿Podrías dar un poco más de detalle sobre ese problema?',
    placeholder: 'Ej: Nos toma 5 días y siempre encontramos inconsistencias que debemos corregir a mano...',
  },
  {
    id: 'objetivo_principal',
    section: 'Problemas y Objetivos',
    type: QuestionType.CHOICE,
    text: 'Finalmente, ¿qué objetivo concreto esperas lograr con la automatización?',
    options: [
      'Reducir tiempos drásticamente',
      'Aumentar la calidad y precisión de los datos',
      'Liberar al equipo de tareas repetitivas',
      'Mejorar el cumplimiento normativo o de calidad',
      'Integrar sistemas para tener una fuente única de verdad'
    ]
  },
  {
    id: 'email',
    section: 'Contacto',
    type: QuestionType.EMAIL,
    text: '¡Estamos listos! Para enviarte el diagnóstico completo, ¿cuál es tu correo electrónico?',
    placeholder: 'tu.correo@empresa.com',
  },
  {
    id: 'telefono',
    section: 'Contacto',
    type: QuestionType.TEXT,
    text: '¿Te gustaría dejarnos un número de teléfono? (Opcional)',
    placeholder: '+56 9 1234 5678',
    optional: true,
  },
  {
    id: 'consentimiento',
    section: 'Consentimiento',
    type: QuestionType.CHOICE,
    text: 'Por último, ¿autorizas que te contactemos para clarificar información y presentarte el plan de acción?',
    options: ['Sí, autorizo', 'No, solo quiero el diagnóstico por ahora'],
  },
];