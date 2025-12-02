// FIX: Import `Modality` for text-to-speech functionality.
import { GoogleGenAI, Type } from "@google/genai";
import type { Answers, Diagnosis } from "../types";

export async function generateDiagnosis(answers: Answers): Promise<Diagnosis> {
  const API_KEY = process.env.API_KEY;
  if (!API_KEY) {
    console.error("API_KEY environment variable not set");
    return {
      summary: "Error de configuración: La clave de API no está disponible.",
      htmlReport: "<html><body><h1>Error de Configuración</h1><p>No se pudo generar el reporte porque la clave de API para el servicio de IA no está configurada.</p></body></html>",
    };
  }
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const model = "gemini-3-pro-preview";
  const prompt = `
    Eres un consultor senior experto en IA y automatización de procesos de Muze AI Consulting (muze.cl), una consultora boutique de Puerto Varas, Chile. Te especializas en el ecosistema de Microsoft (Power Platform, AI Builder, Copilot) y tienes vasta experiencia en industrias reguladas como la salmonera, alimentos y manufactura.

    Tu tarea es analizar los datos del siguiente cuestionario de un cliente potencial y generar un informe de diagnóstico preliminar de alta calidad, detallado y profesional en español. El resultado DEBE ser un objeto JSON válido que contenga un 'summary' y un 'htmlReport'.

    Datos del Cliente:
    ${JSON.stringify(answers, null, 2)}

    **Instrucciones para el JSON de salida:**

    1.  **summary**: Un resumen breve y atractivo (2-3 párrafos) para mostrar en la web. Debe resaltar el principal 'dolor' y la mayor oportunidad, invitando a revisar el reporte completo que se enviará por correo.

    2.  **htmlReport**: Un informe profesional y detallado en formato HTML, listo para ser enviado por correo. Debe tener un diseño **elegante, limpio y muy profesional**. Usa CSS en línea para máxima compatibilidad.
        *   **Estilo General**:
            *   **Fuente**: Utiliza la fuente 'Inter'. Importala desde Google Fonts en el \`<head>\` del HTML. El \`font-family\` principal debe ser \`'Inter', Arial, sans-serif\`.
            *   **Colores**: Fondo del \`<body>\` #f4f4f4. Contenedor principal con fondo blanco (#ffffff), texto principal #333333. **El color de acento para todos los títulos (h2, h3) debe ser negro (#000000)** para un look más sobrio y profesional.
            *   **Diseño de Bloques**:
                *   El contenedor principal debe tener \`border: 1px solid #e0e0e0;\` y \`border-radius: 12px;\` para un aspecto suave y moderno.
                *   El "Resumen Ejecutivo" debe estar dentro de un bloque visualmente distinto, con un fondo gris claro (\`background-color: #f9f9f9;\`), \`padding: 20px;\` y \`border-radius: 8px;\`.
                *   Utiliza un espaciado generoso (padding y margin) entre secciones para mejorar la legibilidad.
        *   **Estructura del Contenido (Detallado y Profesional)**:
            *   **Cabecera**: Una tabla con el logo de Muze a la izquierda (https://blog.muze.cl/wp-content/uploads/2025/09/muze_aiconsulting-1.png, width 150px), y a la derecha el título "Informe de Diagnóstico Preliminar", el nombre de la empresa del cliente, y la fecha actual.
            *   **Introducción**: Un saludo personalizado y una breve introducción al propósito del informe.
            *   **Resumen Ejecutivo**: Un párrafo conciso y potente que resume los hallazgos clave, el impacto de negocio y la recomendación principal. Debe ser directo y estratégico.
            *   **Informe Detallado**: Estructurado en las siguientes 5 secciones con títulos claros y contenido de alto valor:
                1.  **Análisis de la Situación Actual:** Describe el proceso del cliente y los desafíos identificados. Enfócate en el impacto de negocio de cada "dolor" (ej: "Riesgo de cumplimiento normativo", "Coste de oportunidad por horas manuales").
                2.  **Identificación de Oportunidades Clave:** Detalla las áreas de mejora más significativas. Traduce las oportunidades en valor tangible (ej: "Liberación de X horas para análisis estratégico", "Aumento de la fiabilidad de los datos en un 99%").
                3.  **Solución Propuesta (Alto Nivel):** Recomienda una solución concreta y justificada, mencionando tecnologías específicas (ej: Power Automate, Power BI). Explica CÓMO la solución aborda los problemas y por qué es la opción correcta para su ecosistema (ej: "Aprovechando su licenciamiento Microsoft 35 existente...").
                4.  **Hoja de Ruta Sugerida:** Propone los próximos 2-3 pasos como una hoja de ruta clara (ej: "Fase 1: Taller de Mapeo de Procesos", "Fase 2: Desarrollo de Prototipo Funcional").
                5.  **Estimación de Beneficios e Impacto (ROI):** Describe los beneficios cualitativos y cuantitativos de forma convincente. Sé específico (ej: "Reducción estimada del 90% en el tiempo de ciclo del reporte", "Mitigación de riesgos de multas por errores de transcripción").
            *   **Próximos Pasos**: Un llamado a la acción claro y profesional. El llamado a la acción DEBE ser un botón HTML estilizado que enlace a Calendly. Utiliza exactamente el siguiente código HTML para el botón:
                \`\`\`html
                <a href="https://calendly.com/mcrunin/30min" target="_blank" style="display: inline-block; background-color: #0a0a0a; color: #ffffff; padding: 14px 28px; text-align: center; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 16px; border: 1px solid #0a0a0a; transition: background-color 0.3s, color 0.3s;">Agendar Sesión Estratégica</a>
                \`\`\`
            *   **Pie de Página**:
                *   **Línea Divisoria**: \`<hr style="border: 0; border-top: 1px solid #e0e0e0; margin: 20px 0;">\`
                *   **Título de Tecnologías**: \`<p style="text-align: center; color: #555555; margin-bottom: 20px;">Tecnologías con las que trabajamos</p>\`
                *   **Logos de Tecnologías**: Una tabla centrada para alinear los logos.
                    \`\`\`html
                    <table role="presentation" border="0" cellpadding="0" cellspacing="0" style="margin: 0 auto; width: 100%; max-width: 400px;">
                      <tr>
                        <td align="center" style="padding: 0 10px;">
                          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Microsoft_logo_%282012%29.svg/1280px-Microsoft_logo_%282012%29.svg.png" alt="Microsoft" style="height: 25px;">
                        </td>
                        <td align="center" style="padding: 0 10px;">
                          <img src="https://dapulse-res.cloudinary.com/image/upload/f_auto,q_auto/remote_mondaycom_static/img/monday-logo-x2.png" alt="Monday.com" style="height: 30px;">
                        </td>
                        <td align="center" style="padding: 0 10px;">
                          <img src="https://blog.muze.cl/wp-content/uploads/2025/10/5e40b071bd53aea08d60c8eb4e029896.png" alt="n8n" style="height: 25px;">
                        </td>
                      </tr>
                    </table>
                    \`\`\`
                *   **Segunda Línea Divisoria**: \`<hr style="border: 0; border-top: 1px solid #e0e0e0; margin: 20px 0;">\`
                *   **Título de Membresía**: \`<p style="text-align: center; color: #555555; margin-bottom: 15px;">Somos orgullosos miembros del</p>\`
                *   **Logo de Nvidia**: Centrado.
                    \`\`\`html
                    <div style="text-align: center;">
                      <img src="https://blog.muze.cl/wp-content/uploads/2025/10/nvidia-inception-program-badge-rgb-for-screen.png" alt="Nvidia Inception Program" style="height: 50px;">
                    </div>
                    \`\`\`

    Basado en todo lo anterior, genera el diagnóstico final con un tono experto, claro y orientado a resultados.
  `;

  const response = await ai.models.generateContent({
    model: model,
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: {
            type: Type.STRING,
            description:
              "Un resumen breve y atractivo (2-3 párrafos) para mostrar en la web. Debe resaltar el principal 'dolor' y la mayor oportunidad, invitando a revisar el reporte completo.",
          },
          htmlReport: {
            type: Type.STRING,
            description:
              "El informe detallado en formato HTML completo, con CSS en línea, logos y la estructura solicitada para ser enviado por correo.",
          },
        },
        required: ["summary", "htmlReport"],
      },
      thinkingConfig: { thinkingBudget: 32768 },
    },
  });

  const rawText = (response as any).text?.trim?.() ?? "";

  // Intentar parseo robusto del JSON
  let diagnosisData: Diagnosis | null = null;
  if (rawText) {
    try {
      diagnosisData = JSON.parse(rawText);
    } catch (e) {
      // Intento de rescate: extraer bloque JSON entre el primer "{" y el último "}"
      const start = rawText.indexOf("{");
      const end = rawText.lastIndexOf("}");
      if (start !== -1 && end !== -1 && end > start) {
        const maybeJson = rawText.slice(start, end + 1);
        try {
          diagnosisData = JSON.parse(maybeJson);
        } catch (_) {
          // Ignorar, caemos a fallback más abajo
        }
      }
    }
  }

  if (diagnosisData) {
    return diagnosisData;
  }

  // Si llegamos aquí, no se pudo parsear el JSON, lanzamos error para que App.tsx maneje el reintento
  throw new Error("Failed to parse diagnosis JSON from Gemini response");
}