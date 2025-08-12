import React, { useState, useRef } from 'react';
import { CheckCircle, X, FileText, Building2, Users, Calendar, Eye, Hash } from 'lucide-react';
import GeneradorForms from "../GeneradorForms/GeneradorForms";
import FormulariosRealizados from "../FormulariosRealizados/FormulariosRealizados";

const CuestionarioAdmin = () => {
    // Datos predefinidos de los formularios que quieres cargar
    const formulariosIniciales = [
        {
            id: 'form-1',
            title: 'Sección 1: Preguntas abiertas',
            descripcion: 'A continuación se señalan diversos aspectos relacionados al trabajo. Indique en cada respuesta el orden de importancia que tienen para usted, ponga el número 1 al consideré más importante , 2 al que siga en importancia hasta completar los doce, no debe repetir números ni dejar enunciados sin número.',
            createdAt: '11 Ago 2025',
            totalQuestions: 12,
            empresaId: '', // TechCorp Solutions
            areaId: '', // Recursos Humanos
            questions: [
                { id: 'q1-1', title: 'Instalaciones agradables para trabajar', type: 'open', required: true },
                { id: 'q1-2', title: 'Ambiente agradable con los compañeros de trabajo', type: 'open', required: true },
                { id: 'q1-3', title: 'Buena relación personal con mi jefe(a)', type: 'open', required: true },
                { id: 'q1-4', title: 'Horarios de trabajo adecuados', type: 'open', required: true },
                { id: 'q1-5', title: 'Buen sueldo', type: 'open', required: true },
                { id: 'q1-6', title: 'Buenas prestaciones', type: 'open', required: true },
                { id: 'q1-7', title: 'Un trabajo que me guste', type: 'open', required: true },
                { id: 'q1-8', title: 'Posibilidades de desarrollo laboral', type: 'open', required: true },
                { id: 'q1-9', title: 'Un empleo estable y seguro', type: 'open', required: true },
                { id: 'q1-10', title: 'Un jefe con el que me entienda en el trabajo', type: 'open', required: true },
                { id: 'q1-11', title: 'Un trabajo interesante y retador', type: 'open', required: true },
                { id: 'q1-12', title: 'Reconocimiento de mi trabajo', type: 'open', required: true }
            ]
        },
        {
            id: 'form-2',
            title: 'Sección II: Preguntas abiertas',
            descripcion: 'A continuación se indican diversas causas por las cuales es posible que el personal deje la empresa. Revíselas e indique —desde su punto de vista— cuáles considera que son las que motivan la salida del personal, asignando el número 1 a la principal, 2 a la siguiente en importancia y así sucesivamente hasta completar las 13, no debe repetir números ni dejar enunciados sin número.',
            createdAt: '11 Ago 2025',
            totalQuestions: 13,
            empresaId: '', // InnovateXYZ
            areaId: '', // Operaciones
            questions: [
                { id: 'q2-1', title: 'Incumplimiento de las normas de la empresa', type: 'open', required: true },
                { id: 'q2-2', title: 'Falta de habilidades para desempeñar el puesto', type: 'open', required: true },
                { id: 'q2-3', title: 'Por mejores ingresos', type: 'open', required: true },
                { id: 'q2-4', title: 'Falta de adaptación a la forma en la que se trabaja en la empresa', type: 'open', required: true },
                { id: 'q2-5', title: 'Falta de adaptación al equipo de trabajo', type: 'open', required: true },
                { id: 'q2-6', title: 'Carencia de oportunidades de desarrollo', type: 'open', required: true },
                { id: 'q2-7', title: 'Por los horarios de trabajo', type: 'open', required: true },
                { id: 'q2-8', title: 'Problemas con jefe(a) directo(a)', type: 'open', required: true },
                { id: 'q2-9', title: 'Incertidumbre en el trabajo', type: 'open', required: true },
                { id: 'q2-10', title: 'Por no alcanzar las metas', type: 'open', required: true },
                { id: 'q2-11', title: 'Falta de interés por las funciones del puesto', type: 'open', required: true },
                { id: 'q2-12', title: 'Promesas no cumplidas por parte de la empresa', type: 'open', required: true },
                { id: 'q2-13', title: 'Falta de claridad en las funciones y responsabilidades del puesto', type: 'open', required: true }
            ]
        },
        {
            id: 'form-3',
            title: 'Sección III: Preguntas abiertas',
            descripcion: 'A continuación se presentan diversos aspectos para que señale qué es lo que más le gusta de la empresa. Marque con el número 1 lo que más le agrada y continúe dando el orden que indique su preferencia.',
            createdAt: '11 Ago 2025',
            totalQuestions: 11,
            empresaId: '', // GlobalTech Industries
            areaId: '', // Investigación y Desarrollo
            questions: [
                { id: 'q3-1', title: 'Ambiente de trabajo', type: 'open', required: true },
                { id: 'q3-2', title: 'Estilo de liderazgo', type: 'open', required: true },
                { id: 'q3-3', title: 'Oportunidades de desarrollo', type: 'open', required: true },
                { id: 'q3-4', title: 'Reconocimiento y estímulos al buen desempeño', type: 'open', required: true },
                { id: 'q3-5', title: 'Sueldo', type: 'open', required: true },
                { id: 'q3-6', title: 'Prestaciones', type: 'open', required: true },
                { id: 'q3-7', title: 'Imagen de la empresa', type: 'open', required: true },
                { id: 'q3-8', title: 'Condiciones de trabajo (instalaciones, materiales, herramientas)', type: 'open', required: true },
                { id: 'q3-9', title: 'Capacitación', type: 'open', required: true },
                { id: 'q3-10', title: 'Seguridad en el empleo', type: 'open', required: true },
                { id: 'q3-11', title: 'Posibilidades de desarrollo', type: 'open', required: true }
            ]
        },
        {
            id: 'form-4',
            title: 'GUIA DE REFERENCIA I: Cuestionario para Identificar Trabajadores con Acontecimientos Traumáticos',
            descripcion: "Descripción:\nMarque con una \"X\" la respuesta que corresponda: Sí o No.\n\nInstrucciones:\na) Si todas las respuestas a la Sección I Acontecimientos traumático severo, son \"NO\", no es necesario responder las demás secciones, y el trabajador no requiere una valoración clínica.\n\nb) En caso contrario, si alguna respuesta a la Sección I es \"SI\", se requiere contestar las secciones II, III y IV – Afectación. El trabajador requerirá de atención clínica en cualquiera de los casos siguientes:\n- Cuando responda \"Sí\" en alguna de las preguntas de la Sección II (Recuerdos persistentes sobre acontecimiento).\n- Cuando responda \"Sí\" en tres o más preguntas de la Sección III (Esfuerzo por evitar circunstancias parecidas o asociadas al acontecimiento).\n- Cuando responda \"Sí\" en dos o más de las preguntas de la Sección IV.",
            createdAt: '11 Ago 2025',
            totalQuestions: 19,
            empresaId: '', // TechCorp Solutions
            areaId: '', // Desarrollo
            questions: [
                { id: 'q4-1', title: 'Sección I ¿Ha presenciado o sufrido un accidente con consecuencia de muerte, pérdida de un miembro o lesión grave?', type: 'closed', required: true },
                { id: 'q4-2', title: 'Sección I ¿Ha presenciado o sufrido actos violentos que derivaron en una lesión grave?', type: 'closed', required: true },
                { id: 'q4-3', title: 'Sección I ¿Ha sido víctima de secuestro?', type: 'closed', required: true },
                { id: 'q4-4', title: 'Sección I ¿Ha recibido amenazas?', type: 'closed', required: true },
                { id: 'q4-5', title: 'Sección I ¿Ha experimentado cualquier otro evento que ponga en riesgo su vida o su salud, y/o la de otras personas?', type: 'closed', required: true },
                { id: 'q4-6', title: 'Sección II ¿Ha tenido recuerdos recurrentes sobre el acontecimiento que le provocan malestares?', type: 'closed', required: false },
                { id: 'q4-7', title: 'Sección II ¿Ha tenido sueños recurrentes sobre el acontecimiento que le producen malestar?', type: 'closed', required: false },
                { id: 'q4-8', title: 'Sección III ¿Se ha esforzado por evitar sentimientos, conversaciones o situaciones que le recuerden el acontecimiento?', type: 'closed', required: false },
                { id: 'q4-9', title: 'Sección III ¿Se ha esforzado por evitar actividades, lugares o personas que le recuerden el acontecimiento?', type: 'closed', required: false },
                { id: 'q4-10', title: 'Sección III ¿Ha tenido dificultad para recordar alguna parte importante del evento?', type: 'closed', required: false },
                { id: 'q4-11', title: 'Sección III ¿Ha disminuido su interés en sus actividades cotidianas?', type: 'closed', required: false },
                { id: 'q4-12', title: 'Sección III ¿Se ha sentido alejado o distante de los demás?', type: 'closed', required: false },
                { id: 'q4-13', title: 'Sección III ¿Ha tenido dificultad para expresar sus sentimientos?', type: 'closed', required: false },
                { id: 'q4-14', title: 'Sección III ¿Ha tenido la impresión de que su vida se acortará o que tiene un futuro limitado?', type: 'closed', required: false },
                { id: 'q4-15', title: 'Sección IV ¿Ha tenido dificultades para dormir?', type: 'closed', required: false },
                { id: 'q4-16', title: 'Sección IV ¿Ha estado particularmente irritable o ha tenido arranques de coraje?', type: 'closed', required: false },
                { id: 'q4-17', title: 'Sección IV ¿Ha tenido dificultad para concentrarse?', type: 'closed', required: false },
                { id: 'q4-18', title: 'Sección IV ¿Ha estado nervioso o constantemente en alerta?', type: 'closed', required: false },
                { id: 'q4-19', title: 'Sección IV ¿Se ha sobresaltado fácilmente por cualquier cosa?', type: 'closed', required: false }
            ]
        },
        {
            id: 'form-5',
            title: 'GUIA DE REFERENCIA II: Cuestionario para Identificar los factores de riesgo psicosocial en los centros de trabajo',
            descripcion: 'Para responder las preguntas siguientes considere las condiciones de su centro de trabajo, así como la cantidad y ritmo de trabajo',
            createdAt: '11 Ago 2025',
            totalQuestions: 48,
            empresaId: '',
            areaId: '',
            questions: [
              // Sección I – Cantidad y ritmo de trabajo (1–9)
              { id: 'q5-1',  title: 'Sección I Mi trabajo me exige hacer mucho esfuerzo físico', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q5-2',  title: 'Sección I Me preocupa sufrir un accidente en mi trabajo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q5-3',  title: 'Sección I Considero que las actividades que realizo son peligrosas', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q5-4',  title: 'Sección I Por la cantidad de trabajo que tengo debo quedarme tiempo adicional a mi turno', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q5-5',  title: 'Sección I Por la cantidad de trabajo que tengo debo trabajar sin parar', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q5-6',  title: 'Sección I Considero que es necesario mantener un ritmo de trabajo acelerado', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q5-7',  title: 'Sección I Mi trabajo exige que esté muy concentrado', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q5-8',  title: 'Sección I Mi trabajo requiere que memorice mucha información', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q5-9',  title: 'Sección I Mi trabajo exige que atienda varios asuntos al mismo tiempo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
          
              // Sección II – Actividades y responsabilidades (10–13)
              { id: 'q5-10', title: 'Sección II En mi trabajo soy responsable de cosas de mucho valor', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q5-11', title: 'Sección II Respondo ante mi jefe por los resultados de toda mi área de trabajo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q5-12', title: 'Sección II En mi trabajo me dan órdenes contradictorias', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q5-13', title: 'Sección II Considero que en mi trabajo me piden hacer cosas innecesarias', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
          
              // Sección III – Tiempo y responsabilidades familiares (14–17)
              { id: 'q5-14', title: 'Sección III Trabajo horas extras más de tres veces a la semana', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q5-15', title: 'Sección III Mi trabajo me exige laborar en días de descanso, festivos o fines de semana', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q5-16', title: 'Sección III Considero que el tiempo en el trabajo es mucho y perjudica mis actividades familiares o personales', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q5-17', title: 'Sección III Pienso en las actividades familiares o personales cuando estoy en mi trabajo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
          
              // Sección IV – Toma de decisiones (18–22) [escala invertida]
              { id: 'q5-18', title: 'Sección IV Mi trabajo permite que desarrolle nuevas habilidades', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q5-19', title: 'Sección IV En mi trabajo puedo aspirar a un mejor sueldo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q5-20', title: 'Sección IV Durante mi jornada de trabajo puedo tomar pausas cuando las necesito', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q5-21', title: 'Sección IV Puedo decidir la velocidad a la que realizo mis actividades en mi trabajo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q5-22', title: 'Sección IV Puedo cambiar el orden de las actividades que realizo en mi trabajo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
          
              // Sección V – Capacitación e información (23–27) [invertida]
              { id: 'q5-23', title: 'Sección V Me informan con claridad cuáles son mis funciones', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q5-24', title: 'Sección V Me explican claramente los resultados que debo obtener en mi trabajo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q5-25', title: 'Sección V Me informan con quién puedo resolver problemas o asuntos de trabajo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q5-26', title: 'Sección V Me permiten asistir a capacitaciones relacionadas con mi trabajo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q5-27', title: 'Sección V Recibo capacitación útil para hacer mi trabajo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
          
              // Sección VI – Relaciones laborales (28–40) [28–33 invertida; 34–40 directa]
              { id: 'q5-28', title: 'Sección VI Mi jefe tiene en cuenta mis puntos de vista y opiniones', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q5-29', title: 'Sección VI Mi jefe ayuda a solucionar los problemas que se presentan en mi trabajo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q5-30', title: 'Sección VI Puedo confiar en mis compañeros de trabajo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q5-31', title: 'Sección VI Cuando realizamos trabajo de equipo los compañeros colaboran', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q5-32', title: 'Sección VI Mis compañeros de trabajo me ayudan cuando tengo dificultades', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q5-33', title: 'Sección VI En mi trabajo puedo expresarme libremente sin interrupciones', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q5-34', title: 'Sección VI Recibo críticas constantes a mi persona y/o trabajo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q5-35', title: 'Sección VI Recibo burlas, calumnias, difamaciones, humillaciones o ridiculizaciones', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q5-36', title: 'Sección VI Se ignora mi presencia o se me excluye de las reuniones de trabajo y en la toma de decisiones', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q5-37', title: 'Sección VI Se manipulan las situaciones de trabajo para hacerme parecer un mal trabajador', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q5-38', title: 'Sección VI Se ignoran mis éxitos laborales y se atribuyen a otros trabajadores', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q5-39', title: 'Sección VI Me bloquean o impiden las oportunidades que tengo para obtener ascenso o mejorar en mi trabajo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q5-40', title: 'Sección VI He presenciado actos de violencia en mi centro de trabajo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
          
              // Sección VII – Atención a clientes y usuarios
              { id: 'q5-41', title: 'Sección VII En mi trabajo debo brindar servicio a clientes o usuarios (Si su respuesta fue "NO" pase a las preguntas de la sección siguiente)', type: 'closed', required: true},
              { id: 'q5-42', title: 'Sección VII Atiendo a clientes o usuarios muy enojados', type: 'rating', required: false, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', showIf: { questionId: 'q5-41', equals: 'Sí' } },
              { id: 'q5-43', title: 'Sección VII Mi trabajo me exige atender personas muy necesitadas de ayuda o enfermas', type: 'rating', required: false, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', showIf: { questionId: 'q5-41', equals: 'Sí' } },
              { id: 'q5-44', title: 'Sección VII Para hacer mi trabajo debo demostrar sentimientos distintos a los míos', type: 'rating', required: false, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', showIf: { questionId: 'q5-41', equals: 'Sí' } },
          
              // Sección VIII – Supervisión de personal
              { id: 'q5-45', title: 'Sección VIII Soy jefe de otros trabajadores (Si su respuesta fue "NO",  ha concluido el cuestionario)', type: 'closed', required: true},
              { id: 'q5-46', title: 'Sección VIII Comunican tarde los asuntos de trabajo', type: 'rating', required: false, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', showIf: { questionId: 'q5-45', equals: 'Sí' } },
              { id: 'q5-47', title: 'Sección VIII Dificultan el logro de los resultados de trabajo', type: 'rating', required: false, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', showIf: { questionId: 'q5-45', equals: 'Sí' } },
              { id: 'q5-48', title: 'Sección VIII Ignoran las sugerencias para mejorar su trabajo', type: 'rating', required: false, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', showIf: { questionId: 'q5-45', equals: 'Sí' } }
            ]
          },
          {
            id: 'form-6',
            title: 'GUIA DE REFERENCIA III: Cuestionario para identificar los factores de riesgo psicosocial y evaluar el entorno organizacional en los centros de trabajo',
            descripcion: 'Para responder a las preguntas siguientes considere las condiciones ambientales de su centro de trabajo.',
            createdAt: '11 Ago 2025',
            totalQuestions: 74,
            empresaId: '',
            areaId: '',
            questions: [
              // Ambiente de trabajo
              { id: 'q6-1',  title: 'Sección I El espacio donde trabajo me permite realizar mis actividades de forma segura e higiénica', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q6-2',  title: 'Sección I Mi trabajo me exige hacer mucho esfuerzo físico', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q6-3',  title: 'Sección I Me preocupa sufrir un accidente en mi trabajo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q6-4',  title: 'Sección I Considero que en mi trabajo se aplican las normas de seguridad y salud en el trabajo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q6-5',  title: 'Sección I Considero que las actividades que realizo son peligrosas', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
          
              // Cantidad y ritmo
              { id: 'q6-6',  title: 'Sección II Por la cantidad de trabajo que tengo debo quedarme tiempo adicional en mi turno', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q6-7',  title: 'Sección II Por la cantidad de trabajo que tengo debo trabajar sin parar', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q6-8',  title: 'Sección II Considero que es necesario mantener un ritmo de trabajo acelerado', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
          
              // Esfuerzo mental
              { id: 'q6-9',  title: 'Sección III Mi trabajo exige que esté muy concentrado', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q6-10', title: 'Sección III Mi trabajo requiere que memorice mucha información', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q6-11', title: 'Sección III En mi trabajo tengo que tomar decisiones difíciles muy rápido', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q6-12', title: 'Sección III Mi trabajo exige que atienda varios asuntos al mismo tiempo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
          
              // Actividades y responsabilidades
              { id: 'q6-13', title: 'Sección IV En mi trabajo soy responsable de muchas cosas de valor', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q6-14', title: 'Sección IV Respondo ante mi jefe por los resultados de toda mi área de trabajo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q6-15', title: 'Sección IV En el trabajo me dan órdenes contradictorias', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q6-16', title: 'Sección IV Considero que en mi trabajo me piden hacer cosas innecesarias', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
          
              // Jornada
              { id: 'q6-17', title: 'Sección V Trabajo horas extras más de tres veces a la semana', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q6-18', title: 'Sección V Mi trabajo me exige laborar en días de descanso, festivos o fines de semana', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q6-19', title: 'Sección V Considero que el tiempo que trabajo es mucho y perjudica mis actividades familiares o personales', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q6-20', title: 'Sección V Debo atender asuntos de trabajo cuando estoy en casa', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q6-21', title: 'Sección V Pienso en las actividades familiares o personales cuando estoy en mi trabajo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q6-22', title: 'Sección V Pienso que mis responsabilidades familiares afectan a mi trabajo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
          
              // Decisiones (invertida)
              { id: 'q6-23', title: 'Sección VI Mi trabajo permite que desarrolle nuevas habilidades', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q6-24', title: 'Sección VI En mi trabajo puedo aspirar a un mejor puesto', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q6-25', title: 'Sección VI Durante mi jornada de trabajo puedo tomar pausas cuando las necesito', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q6-26', title: 'Sección VI Puedo decidir cuánto trabajo realizo durante la jornada laboral', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q6-27', title: 'Sección VI Puedo decidir la velocidad a la que realizo mis actividades en mi trabajo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q6-28', title: 'Sección VI Puedo cambiar el orden de las actividades que realizo en mi trabajo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
          
              // Cambios en el trabajo
              { id: 'q6-29', title: 'Sección VII Los cambios que se presentan en mi trabajo dificultan mi labor', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q6-30', title: 'Sección VII Cuando se presentan cambios en mi trabajo se tienen en cuenta mis ideas o aportaciones', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
          
              // Capacitación e información (invertida)
              { id: 'q6-31', title: 'Sección VIII Me informan con claridad cuáles son mis funciones', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q6-32', title: 'Sección VIII Me explican claramente los resultados que debo tener en mi trabajo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q6-33', title: 'Sección VIII Me explican claramente los objetivos de mi trabajo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q6-34', title: 'Sección VIII Me informan con quién puedo resolver problemas o asuntos de trabajo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q6-35', title: 'Sección VIII Me permiten asistir a capacitaciones relacionadas con mi trabajo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q6-36', title: 'Sección VIII Recibo capacitación útil para hacer mi trabajo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
          
              // Jefes (invertida)
              { id: 'q6-37', title: 'Sección IX Mi jefe ayuda a organizar mejor mi trabajo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q6-38', title: 'Sección IX Mi jefe tiene en cuenta mis puntos de vista y opiniones', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q6-39', title: 'Sección IX Mi jefe me comunica a tiempo la información relacionada a mi trabajo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q6-40', title: 'Sección IX La orientación que me da mi jefe me ayuda a realizar mi trabajo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q6-41', title: 'Sección IX Mi jefe ayuda a solucionar los problemas que se presentan en el trabajo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
          
              // Compañeros (invertida)
              { id: 'q6-42', title: 'Sección X Puedo confiar en mis compañeros de trabajo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q6-43', title: 'Sección X Entre compañeros solucionamos los problemas de trabajo en forma respetuosa', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q6-44', title: 'Sección X En mi trabajo me hacen sentir parte del grupo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q6-45', title: 'Sección X Cuando tenemos que realizar trabajo de equipo los compañeros colaboran', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q6-46', title: 'Sección X Mis compañeros de trabajo me ayudan cuando tengo dificultades', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
          
              // Reconocimiento / pertenencia / estabilidad
              { id: 'q6-47', title: 'Sección XI Me informan sobre lo que hago bien en mi trabajo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q6-48', title: 'Sección XI La forma como evalúan mi trabajo en mi centro de trabajo me ayuda a mejorar mi desempeño', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q6-49', title: 'Sección XI En mi centro de trabajo me pagan a tiempo mi salario', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q6-50', title: 'Sección XI El pago que recibo es el que merezco por el trabajo que realizo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q6-51', title: 'Sección XI Si obtengo los resultados esperados en mi trabajo me recompensan o reconocen', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q6-52', title: 'Sección XI Las personas que hacen bien el trabajo pueden crecer laboralmente', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q6-53', title: 'Sección XI Considero que mi trabajo es estable', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q6-54', title: 'Sección XI En mi trabajo existe continua rotación de personal', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q6-55', title: 'Sección XI Siento orgullo de laborar en este centro de trabajo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q6-56', title: 'Sección XI Me siento comprometido con mi trabajo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
          
              // Violencia laboral
              { id: 'q6-57', title: 'Sección XII En mi trabajo puedo expresarme libremente sin interrupciones', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', invertida: true },
              { id: 'q6-58', title: 'Sección XII Recibo críticas constantes a mi persona y/o trabajo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q6-59', title: 'Sección XII Recibo burlas, calumnias, difamaciones, humillaciones o ridiculizaciones', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q6-60', title: 'Sección XII Se ignora mi presencia o se me excluye de las reuniones de trabajo y en la toma de decisiones', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q6-61', title: 'Sección XII Se manipulan las situaciones de trabajo para hacerme parecer mal trabajador', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q6-62', title: 'Sección XII Se ignoran mis éxitos laborales y se atribuyen a otros trabajadores', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q6-63', title: 'Sección XII Me bloquean o impiden las oportunidades que tengo para obtener ascenso o mejora en mi trabajo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
              { id: 'q6-64', title: 'Sección XII He presenciado actos de violencia en mi centro de trabajo', type: 'rating', required: true, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre' },
          
              // Atención a clientes – pregunta cerrada + condicionales (65–68)
              { id: 'q6-C1', title: 'Sección XIII En mi trabajo debo brindar servicio a clientes o usuarios (si responde "No", salte a la siguiente sección)', type: 'closed', required: true },
              { id: 'q6-65', title: 'Sección XIII Atiendo clientes o usuarios muy enojados', type: 'rating', required: false, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', showIf: { questionId: 'q6-C1', equals: 'Sí' } },
              { id: 'q6-66', title: 'Sección XIII Mi trabajo me exige atender personas muy necesitadas de ayuda o enfermas', type: 'rating', required: false, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', showIf: { questionId: 'q6-C1', equals: 'Sí' } },
              { id: 'q6-67', title: 'Sección XIII Para hacer mi trabajo debo demostrar sentimientos distintos a los míos', type: 'rating', required: false, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', showIf: { questionId: 'q6-C1', equals: 'Sí' } },
              { id: 'q6-68', title: 'Sección XIII Mi trabajo me exige atender situaciones de violencia', type: 'rating', required: false, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', showIf: { questionId: 'q6-C1', equals: 'Sí' } },
          
              // Supervisión – pregunta cerrada + condicionales (69–72)
              { id: 'q6-C2', title: 'Sección XIV Soy jefe de otros trabajadores (si responde "No", ha concluido el cuestionario)', type: 'closed', required: true },
              { id: 'q6-69', title: 'Sección XIV Comunican tarde los asuntos de trabajo', type: 'rating', required: false, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', showIf: { questionId: 'q6-C2', equals: 'Sí' } },
              { id: 'q6-70', title: 'Sección XIV Dificultan el logro de los resultados de trabajo', type: 'rating', required: false, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', showIf: { questionId: 'q6-C2', equals: 'Sí' } },
              { id: 'q6-71', title: 'Sección XIV Cooperan poco cuando se necesita', type: 'rating', required: false, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', showIf: { questionId: 'q6-C2', equals: 'Sí' } },
              { id: 'q6-72', title: 'Sección XIV Ignoran las sugerencias para mejorar su trabajo', type: 'rating', required: false, etiquetaMinima: 'Nunca', etiquetaMaxima: 'Siempre', showIf: { questionId: 'q6-C2', equals: 'Sí' } }
            ]
          },
          {
            id: 'form-7',
            title: 'GUIA DE REFERENCIA V: Datos del Trabajador',
            descripcion: 'Complete la información general del trabajador.',
            createdAt: '11 Ago 2025',
            totalQuestions: 16, // 15 + 1 condicional
            empresaId: '',
            areaId: '',
            questions: [
              // Datos personales
              { id: 'q7-1',  title: 'Sexo', type: 'multiple', required: true,
                options: ['Masculino', 'Femenino'] },
          
              { id: 'q7-2',  title: 'Edad en años (rango)', type: 'multiple', required: true,
                options: ['15-19','20-24','25-29','30-34','35-39','40-44','45-49','50-54','55-59','60-64','65-69','70 o más'] },
          
              { id: 'q7-3',  title: 'Estado civil', type: 'multiple', required: true,
                options: ['Casado', 'Soltero', 'Unión libre', 'Divorciado', 'Viudo'] },
          
              // Nivel de estudios
              { id: 'q7-4',  title: 'Nivel de estudios (último alcanzado)', type: 'multiple', required: true,
                options: ['Sin formación', 'Primaria', 'Secundaria', 'Preparatoria o bachillerato', 'Técnico Superior', 'Licenciatura', 'Maestría', 'Doctorado'] },
          
              { id: 'q7-5',  title: 'Estatus del último nivel', type: 'multiple', required: true,
                options: ['Terminada', 'Incompleta'],
                showIf: { questionId: 'q7-4', notEquals: 'Sin formación' } },
          
              // Datos laborales
              { id: 'q7-6',  title: 'Ocupación / Profesión / Puesto', type: 'open', required: true },
              { id: 'q7-7',  title: 'Departamento / Sección / Área', type: 'open', required: true },
          
              { id: 'q7-8', title: 'Tipo de puesto', type: 'multiple', required: true,
                options: ['Operativo', 'Profesional técnico', 'Supervisor', 'Gerente'] },
          
              { id: 'q7-9', title: 'Tipo de contratación', type: 'multiple', required: true,
                options: ['Por obra o proyecto', 'Por tiempo determinado (temporal)', 'Tiempo indeterminado', 'Honorarios'] },
          
              { id: 'q7-10', title: 'Tipo de personal', type: 'multiple', required: true,
                options: ['Sindicalizado', 'Confianza', 'Ninguno'] },
          
              { id: 'q7-11', title: 'Tipo de jornada de trabajo', type: 'multiple', required: true,
                options: ['Fijo nocturno (20:00–06:00)', 'Fijo diurno (06:00–20:00)', 'Fijo mixto (combinación nocturno y diurno)'] },
          
              { id: 'q7-12', title: 'Realiza rotación de turnos', type: 'closed', required: true,
                options: ['Sí', 'No'] },
          
              { id: 'q7-13', title: 'Tiempo de experiencia laboral', type: 'multiple', required: true,
                options: ['menos de 6 meses', 'entre 6 meses y 1 año', 'entre 1 año y 4 años', 'entre 5 años y 9 años', 'entre 10 y 14 años', 'entre 15 y 19 años', 'entre 20 y 24 años', '25 años o más'] },
          
              { id: 'q7-14', title: 'Tiempo en el puesto actual', type: 'multiple', required: true,
                options: ['menos de 6 meses', 'entre 6 meses y 1 año', 'entre 1 año y 4 años', 'entre 5 años y 9 años', 'entre 10 y 14 años', 'entre 15 y 19 años', 'entre 20 y 24 años', '25 años o más'] }
            ]
          }
          
          
          
    ];

    // CAMBIO PRINCIPAL: Inicializar con los formularios predefinidos
    const [savedForms, setSavedForms] = useState(formulariosIniciales);
    const [showModal, setShowModal] = useState(false);
    const [pendingFormData, setPendingFormData] = useState(null);
    const [copiedFormData, setCopiedFormData] = useState(null);
    const generadorRef = useRef();

    // Datos hardcodeados para empresas (igual que en GeneradorForms)
    const empresasData = [
        {
            id: 1,
            nombre: "TechCorp Solutions",
            areas: [
                { id: 1, nombre: "Recursos Humanos" },
                { id: 2, nombre: "Desarrollo" },
                { id: 3, nombre: "Marketing" },
                { id: 4, nombre: "Ventas" }
            ]
        },
        {
            id: 2,
            nombre: "InnovateXYZ",
            areas: [
                { id: 5, nombre: "Operaciones" },
                { id: 6, nombre: "Finanzas" },
                { id: 7, nombre: "Logística" },
                { id: 8, nombre: "Calidad" }
            ]
        },
        {
            id: 3,
            nombre: "GlobalTech Industries",
            areas: [
                { id: 9, nombre: "Investigación y Desarrollo" },
                { id: 10, nombre: "Producción" },
                { id: 11, nombre: "Control de Calidad" },
                { id: 12, nombre: "Mantenimiento" }
            ]
        }
    ];

    const handleSaveForm = (formData) => {
        // En lugar de guardar directamente, mostramos el modal
        setPendingFormData(formData);
        setShowModal(true);
    };

    const confirmSaveForm = () => {
        if (pendingFormData) {
            // Mapear los datos del GeneradorForms al formato que espera FormulariosRealizados
            const newForm = {
                id: Date.now(),
                title: pendingFormData.formulario.titulo || 'Formulario sin título',
                questions: pendingFormData.preguntas.map(pregunta => ({
                    id: pregunta.id || Date.now() + Math.random(),
                    title: pregunta.texto,
                    type: mapQuestionType(pregunta.tipo),
                    required: pregunta.requerida,
                    options: pregunta.opciones || null,
                    etiquetaMinima: pregunta.etiquetaMinima || null,
                    etiquetaMaxima: pregunta.etiquetaMaxima || null
                })),
                createdAt: new Date().toLocaleDateString('es-ES', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                }),
                totalQuestions: pendingFormData.preguntas.length,
                // Datos adicionales del formulario
                descripcion: pendingFormData.formulario.descripcion,
                empresaId: pendingFormData.formulario.empresaId,
                areaId: pendingFormData.formulario.areaId
            };

            setSavedForms(prev => [newForm, ...prev]);

            // Resetear el formulario después de guardar
            if (generadorRef.current) {
                generadorRef.current.resetForm();
            }
        }

        // Cerrar modal y limpiar datos pendientes
        setShowModal(false);
        setPendingFormData(null);
    };

    const cancelSaveForm = () => {
        setShowModal(false);
        setPendingFormData(null);
    };

    // Función para mapear los tipos de pregunta del GeneradorForms a FormulariosRealizados
    const mapQuestionType = (tipo) => {
        const typeMap = {
            'texto': 'open',
            'si_no': 'closed',
            'opcion_multiple': 'multiple',
            'escala': 'rating'
        };
        return typeMap[tipo] || 'open';
    };

    // Funciones auxiliares para obtener nombres de empresa y área
    const getEmpresaNombre = (empresaId) => {
        const empresa = empresasData.find(e => e.id.toString() === empresaId.toString());
        return empresa ? empresa.nombre : 'Empresa no encontrada';
    };

    const getAreaNombre = (empresaId, areaId) => {
        const empresa = empresasData.find(e => e.id.toString() === empresaId.toString());
        if (!empresa) return 'Área no encontrada';
        const area = empresa.areas.find(a => a.id.toString() === areaId.toString());
        return area ? area.nombre : 'Área no encontrada';
    };

    const handleDeleteForm = (formId) => {
        setSavedForms(prev => prev.filter(form => form.id !== formId));
    };

    const handleCopyQuestions = (copiedData) => {
        // Actualizar el estado con los datos copiados
        setCopiedFormData(copiedData);

        // También podemos usar la ref directamente si el componente ya está montado
        if (generadorRef.current) {
            generadorRef.current.loadCopiedData(copiedData);
        }

        // Opcional: scroll hacia el generador de formularios
        const generadorElement = document.querySelector('[data-generator="true"]');
        if (generadorElement) {
            generadorElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    const ConfirmationModal = () => {
        if (!showModal || !pendingFormData) return null;

        const { formulario, preguntas } = pendingFormData;

        return (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[200] p-4">
                <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
                    {/* Header del Modal */}
                    <div className="bg-[#023047] p-6 text-white relative">
                        <button
                            onClick={cancelSaveForm}
                            className="!bg-transparent text-red-300 hover:!bg-transparent absolute top-4 right-4 !border-none !rounded-full border border-transparent hover:border-transparent !transition-color hover:scale-110 hover:text-red-400"
                        >
                            <X size={30} strokeWidth={3} />
                        </button>

                        <div className="flex items-center gap-3">
                            <CheckCircle size={32} />
                            <div>
                                <h2 className="text-2xl font-bold">Confirmar Creación de Formulario</h2>
                                <p className="text-white/80">Revisa los datos antes de confirmar la creación</p>
                            </div>
                        </div>
                    </div>

                    {/* Contenido del Modal */}
                    <div className="p-6 overflow-y-auto max-h-[60vh]">
                        <div className="space-y-6">
                            {/* Información del Formulario */}
                            <div className="bg-blue-50 rounded-xl p-4">
                                <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-800 mb-3">
                                    <FileText size={20} className="text-blue-600" />
                                    Información del Formulario
                                </h3>
                                <div className="space-y-2">
                                    <div>
                                        <span className="font-medium text-gray-700">Título:</span>
                                        <span className="ml-2 text-gray-900">{formulario.titulo}</span>
                                    </div>
                                    {formulario.descripcion && (
                                        <div>
                                            <span className="font-medium text-gray-700">Descripción:</span>
                                            <span className="ml-2 text-gray-900">{formulario.descripcion}</span>
                                        </div>
                                    )}
                                    <div className="flex items-center gap-4 text-sm">
                                        <div className="flex items-center gap-1">
                                            <Building2 size={16} className="text-gray-500" />
                                            <span className="font-medium text-gray-700">Empresa:</span>
                                            <span className="text-gray-900">{getEmpresaNombre(formulario.empresaId)}</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Users size={16} className="text-gray-500" />
                                            <span className="font-medium text-gray-700">Área:</span>
                                            <span className="text-gray-900">{getAreaNombre(formulario.empresaId, formulario.areaId)}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm">
                                        <Calendar size={16} className="text-gray-500" />
                                        <span className="font-medium text-gray-700">Fecha de creación:</span>
                                        <span className="text-gray-900">
                                            {new Date().toLocaleDateString('es-ES', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric'
                                            })}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Preguntas */}
                            <div className="bg-purple-50 rounded-xl p-4">
                                <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-800 mb-3">
                                    <Hash size={20} className="text-purple-600" />
                                    Preguntas ({preguntas.length})
                                </h3>
                                <div className="space-y-3 max-h-60 overflow-y-auto">
                                    {preguntas.map((pregunta, index) => (
                                        <div key={index} className="bg-white rounded-lg p-3 border-l-4 border-purple-400">
                                            <div className="font-medium text-gray-900 mb-1">
                                                {index + 1}. {pregunta.texto}
                                                {pregunta.requerida && <span className="text-red-500 ml-1">*</span>}
                                            </div>
                                            <div className="flex items-center gap-4 text-sm text-gray-600">
                                                <span className="bg-purple-100 px-2 py-1 rounded text-purple-700">
                                                    {pregunta.tipo === 'texto' && 'Pregunta abierta'}
                                                    {pregunta.tipo === 'si_no' && 'Pregunta cerrada (Sí/No)'}
                                                    {pregunta.tipo === 'opcion_multiple' && 'Opción múltiple'}
                                                    {pregunta.tipo === 'escala' && 'Escala numérica (1-10)'}
                                                </span>
                                                {pregunta.opciones && pregunta.opciones.length > 0 && (
                                                    <span className="text-gray-500">
                                                        {pregunta.opciones.length} opciones
                                                    </span>
                                                )}
                                            </div>
                                            {pregunta.opciones && pregunta.opciones.length > 0 && (
                                                <div className="mt-2 text-sm text-gray-600">
                                                    <span className="font-medium">Opciones:</span> {pregunta.opciones.join(', ')}
                                                </div>
                                            )}
                                            {pregunta.tipo === 'escala' && pregunta.etiquetaMinima && pregunta.etiquetaMaxima && (
                                                <div className="mt-2 text-sm text-purple-600 bg-purple-50 px-2 py-1 rounded">
                                                    <span className="font-medium">Escala:</span>
                                                    <span className="ml-1">1 = {pregunta.etiquetaMinima}</span>
                                                    <span className="mx-2">•</span>
                                                    <span>5 = {pregunta.etiquetaMaxima}</span>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Resumen */}
                            <div className="bg-green-50 rounded-xl p-4">
                                <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-800 mb-3">
                                    <Eye size={20} className="text-green-600" />
                                    Resumen
                                </h3>
                                <div className="grid grid-cols-3 gap-4 text-center">
                                    <div className="bg-white rounded-lg p-3">
                                        <div className="text-2xl font-bold text-blue-600">{preguntas.length}</div>
                                        <div className="text-sm text-gray-600">Preguntas</div>
                                    </div>
                                    <div className="bg-white rounded-lg p-3">
                                        <div className="text-2xl font-bold text-orange-600">
                                            {preguntas.filter(p => p.requerida).length}
                                        </div>
                                        <div className="text-sm text-gray-600">Obligatorias</div>
                                    </div>
                                    <div className="bg-white rounded-lg p-3">
                                        <div className="text-2xl font-bold text-purple-600">
                                            {preguntas.filter(p => p.opciones && p.opciones.length > 0).length}
                                        </div>
                                        <div className="text-sm text-gray-600">Con Opciones</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Footer del Modal */}
                    <div className="bg-gray-50 px-6 py-4 flex justify-end gap-3">
                        <button
                            onClick={cancelSaveForm}
                            className="px-6 py-3 text-gray-700 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
                        >
                            Cancelar
                        </button>
                        <button
                            onClick={confirmSaveForm}
                            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl hover:from-blue-600 hover:to-purple-600 transition-all duration-200 font-semibold flex items-center gap-2"
                        >
                            <CheckCircle size={18} />
                            Confirmar Creación
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-t from-cyan-200 to-white">
            <div className="flex flex-col lg:flex-row gap-6 p-4 lg:p-6">
                {/* Generador de formularios - Se muestra primero en móvil */}
                <div className="w-full lg:flex-1 order-1 lg:order-2" data-generator="true">
                    <div className="bg-[#219EBC] backdrop-blur-lg rounded-3xl p-6 lg:p-8 shadow-2xl border border-white/20">
                        <h1 className="text-2xl lg:text-3xl font-bold text-center mb-6 lg:mb-8 text-white">
                            Generador de formularios
                        </h1>
                        <GeneradorForms
                            ref={generadorRef}
                            onSaveForm={handleSaveForm}
                            copiedFormData={copiedFormData}
                        />
                    </div>
                </div>

                {/* Formularios Realizados - Se muestra segundo en móvil */}
                <div className="w-full lg:w-120 order-2 lg:order-1">
                    <div className="bg-[#219EBC] backdrop-blur-lg rounded-3xl p-6 lg:p-8 shadow-2xl border border-white/20 sticky top-6">
                        <h1 className="text-xl lg:text-2xl font-bold text-center mb-6 text-white">
                            Formularios Realizados
                            {savedForms.length > 0 && (
                                <span className="block text-sm font-normal text-white/70 mt-1">
                                    {savedForms.length} formulario{savedForms.length !== 1 ? 's' : ''} creado{savedForms.length !== 1 ? 's' : ''}
                                </span>
                            )}
                        </h1>
                        <FormulariosRealizados
                            forms={savedForms}
                            onDeleteForm={handleDeleteForm}
                            onCopyQuestions={handleCopyQuestions}
                        />
                    </div>
                </div>
            </div>

            {/* Modal de Confirmación */}
            <ConfirmationModal />
        </div>
    );
};

export default CuestionarioAdmin;