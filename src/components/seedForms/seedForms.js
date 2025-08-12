const formulariosData = [
    {
        id: 'form-1',
        title: 'Sección 1: Preguntas abiertas',
        descripcion: 'A continuación se señalan diversos aspectos relacionados al trabajo. Indique en cada respuesta el orden de importancia que tienen para usted, ponga el número 1 al consideré más importante , 2 al que siga en importancia hasta completar los doce, no debe repetir números ni dejar enunciados sin número.',
        createdAt: '11 Ago 2025',
        totalQuestions: 12,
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
        descripcion: 'A continuación se indican diversas causas por las cuales es posible que el personal deje la empresa. Revíselas e indique —desde su punto de vista— cuáles considera que son las que motivan la salida del personal, asignando el número 1 a la principal, 2 a la siguiente en importancia y así sucesivamente hasta completar las 13.',
        createdAt: '11 Ago 2025',
        totalQuestions: 13,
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
        title: 'Cuestionario para Identificar Trabajadores con Acontecimientos Traumáticos',
        descripcion: 'Marque con una "X" la respuesta que corresponda: Sí o No. Cuestionario para evaluar la exposición a eventos traumáticos y sus efectos en el ámbito laboral.',
        createdAt: '11 Ago 2025',
        totalQuestions: 19,
        questions: [
            { id: 'q4-1', title: '¿Ha presenciado o sufrido un accidente con consecuencia de muerte, pérdida de un miembro o lesión grave?', type: 'closed', required: true },
            { id: 'q4-2', title: '¿Ha presenciado o sufrido actos violentos que derivaron en una lesión grave?', type: 'closed', required: true },
            { id: 'q4-3', title: '¿Ha sido víctima de secuestro?', type: 'closed', required: true },
            { id: 'q4-4', title: '¿Ha recibido amenazas?', type: 'closed', required: true },
            { id: 'q4-5', title: '¿Ha experimentado cualquier otro evento que ponga en riesgo su vida o su salud, y/o la de otras personas?', type: 'closed', required: true },
            { id: 'q4-6', title: '¿Ha tenido recuerdos recurrentes sobre el acontecimiento que le provocan malestares?', type: 'closed', required: true },
            { id: 'q4-7', title: '¿Ha tenido sueños recurrentes sobre el acontecimiento que le producen malestar?', type: 'closed', required: true },
            { id: 'q4-8', title: '¿Se ha esforzado por evitar sentimientos, conversaciones o situaciones que le recuerden el acontecimiento?', type: 'closed', required: true },
            { id: 'q4-9', title: '¿Se ha esforzado por evitar actividades, lugares o personas que le recuerden el acontecimiento?', type: 'closed', required: true },
            { id: 'q4-10', title: '¿Ha tenido dificultad para recordar alguna parte importante del evento?', type: 'closed', required: true },
            { id: 'q4-11', title: '¿Ha disminuido su interés en sus actividades cotidianas?', type: 'closed', required: true },
            { id: 'q4-12', title: '¿Se ha sentido alejado o distante de los demás?', type: 'closed', required: true },
            { id: 'q4-13', title: '¿Ha tenido dificultad para expresar sus sentimientos?', type: 'closed', required: true },
            { id: 'q4-14', title: '¿Ha tenido la impresión de que su vida se acortará o que tiene un futuro limitado?', type: 'closed', required: true },
            { id: 'q4-15', title: '¿Ha tenido dificultades para dormir?', type: 'closed', required: true },
            { id: 'q4-16', title: '¿Ha estado particularmente irritable o ha tenido arranques de coraje?', type: 'closed', required: true },
            { id: 'q4-17', title: '¿Ha tenido dificultad para concentrarse?', type: 'closed', required: true },
            { id: 'q4-18', title: '¿Ha estado nervioso o constantemente en alerta?', type: 'closed', required: true },
            { id: 'q4-19', title: '¿Se ha sobresaltado fácilmente por cualquier cosa?', type: 'closed', required: true }
        ]
    }
];