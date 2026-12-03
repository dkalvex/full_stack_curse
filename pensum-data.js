window.PENSUM = {
  meta: {
    title: "Ruta Full Stack Junior sin deudas",
    lead: "Pensum de formación autónoma, de bajo costo, orientado a competencias profesionales y adaptado a turnos laborales 7×3 / 7×4.",
    version: "1.0", lang: "español", duration: "20 ciclos / 400 horas / aproximadamente 14 meses",
    context: "El destinatario tiene formación previa en Misión TIC y trabaja en turnos rotativos. La guía debe facilitar el aprendizaje autónomo, no prometer empleo ni sustituir la práctica."
  },
  purpose: {
    intro: "El objetivo no es completar tutoriales ni acumular certificados: es desarrollar competencias que permitan participar en un equipo de ingeniería de software y afrontar entrevistas para puestos trainee o junior.",
    outcomes: [
      "Resolver problemas con lógica de programación.",
      "Escribir código organizado, mantenible y entendible.",
      "Trabajar con Git y GitHub como en un equipo profesional.",
      "Construir aplicaciones frontend y backend de forma independiente.",
      "Diseñar bases de datos y escribir consultas SQL.",
      "Comprender arquitectura, APIs, seguridad y pruebas de software.",
      "Investigar problemas, depurar código y encontrar soluciones.",
      "Explicar sus decisiones técnicas y afrontar entrevistas sin depender de IA."
    ]
  },
  rest: {
    rows: [
      ["Turno diurno", "7 días", "0 h", "day"],
      ["Descanso", "3 días", "8 h: días 2 y 3, cuatro horas cada uno", "rest"],
      ["Turno nocturno", "7 días", "0 h", "night"],
      ["Descanso", "4 días", "12 h: días 2, 3 y 4, cuatro horas cada uno", "rest"]
    ],
    total: ["Total", "21 días", "20 h"],
    note: "El primer día libre de cada bloque se reserva para recuperar el sueño y descansar. En los 14 días laborales no hay obligación académica. El horario de 9 a. m. a 1 p. m. es orientativo y se ajusta al descanso real. Si se necesita más recuperación, se aplaza el estudio sin acumular horas de compensación.",
    periods: [["1 mes", 29], ["6 meses", 174], ["12 meses", 348], ["15 meses", 435]],
    note2: "La propuesta original calculaba 22 horas por ciclo; con cinco sesiones de cuatro horas son 20. Se propone una ruta de 12–15 meses, con un itinerario base de 14 meses. Las fechas dependen del diagnóstico inicial y del dominio alcanzado."
  },
  method: {
    rows: [
      ["9:00–10:00", "Teoría y conceptos", 60],
      ["10:00–11:30", "Ejercicios de programación", 90],
      ["11:30–12:30", "Desarrollo de proyectos", 60],
      ["12:30–13:00", "Repaso, documentación y Git", 30]
    ],
    note: "Las pausas breves, el repaso de inglés técnico y las evaluaciones se incluyen en estas horas. No son obligaciones adicionales. Al comienzo de cada jornada, revisar las notas y el último commit para retomar el contexto después de los turnos. Al terminar, registrar qué se aprendió, qué quedó pendiente y el siguiente paso."
  },
  beforeInvest: [
    { t: "Revisar las condiciones de cancelación y posibles obligaciones contractuales del bootcamp antes de tomar decisiones; no asumir que cancelar carece de consecuencias." },
    { t: "Crear cuenta en GitHub, instalar Visual Studio Code, Git y Node.js LTS.", links: [["GitHub", "https://github.com/"], ["Visual Studio Code", "https://code.visualstudio.com/"], ["Git", "https://git-scm.com/"], ["Node.js LTS", "https://nodejs.org/"]] },
    { t: "Utilizar recursos gratuitos y una herramienta de IA como tutor, no como generador automático de todas las soluciones." },
    { t: "Realizar el diagnóstico del primer ciclo antes de adquirir cursos adicionales." }
  ],
  stack: [
    ["HTML5", "Estructura y semántica web"], ["CSS3", "Diseño responsive y estilos"], ["JavaScript", "Fundamentos de programación y lógica"],
    ["TypeScript", "Tipado estático y mantenibilidad"], ["React", "Interfaces de usuario"], ["Node.js", "Ejecución de JavaScript en backend"],
    ["Express", "Servidores y APIs REST"], ["PostgreSQL", "Bases de datos relacionales y SQL"], ["Git y GitHub", "Control de versiones y colaboración"],
    ["Vitest", "Pruebas automatizadas"], ["Docker", "Contenedores y entornos reproducibles"], ["GitHub Actions", "Integración continua"]
  ],
  stackNote: "Se elige un solo ecosistema para reducir dispersión. PostgreSQL es la primera base de datos por la importancia de SQL, relaciones, normalización y transacciones. Prisma se introduce después de aprender SQL directamente. No se priorizan Angular, Vue, Python, Java, microservicios ni Kubernetes en esta primera etapa.",
  curriculumNote: "Las horas son una planificación inicial, no una garantía de dominio. Si un módulo requiere refuerzo, repetirlo. Los temas avanzados se abordan a nivel introductorio cuando corresponda. Elegir un recurso principal por módulo; no intentar completar todos los cursos listados.",
  phases: [
    { name: "Fundamentos", modules: [1, 2, 3] },
    { name: "Frontend profesional", modules: [4] },
    { name: "Datos y backend", modules: [5, 6] },
    { name: "Ingeniería profesional", modules: [7, 8] },
    { name: "Empleabilidad", modules: [9] }
  ],
  modules: [
    {
      id: 1, short: "Herramientas y Git", name: "Introducción, herramientas y fundamentos de informática", malla: "01. Informática y herramientas",
      cycles: [1], hours: 20, deliverable: "Repositorio y diagnóstico",
      cycleList: [
        { n: 1, title: "Herramientas, Git y diagnóstico", hours: 20, topics: [
          "Qué es un programa y cómo se ejecuta.", "Lenguajes compilados e interpretados.", "Sistemas operativos, procesos, archivos y directorios.",
          "Terminal: `cd`, `mkdir`, `ls` (o equivalentes en Windows).", "Instalación y configuración de Visual Studio Code.", "Node.js LTS y npm.",
          "Repositorios y control de versiones.", "Git: init, add, commit, push, pull, clone.", "Ramas, merge, conflictos y pull requests.",
          "Internet, cliente, servidor, DNS, HTTP y HTTPS."] }
      ],
      sources: [
        { n: "CS50x", u: "https://cs50.harvard.edu/x/", p: "Harvard, gratuito para estudiar", use: "Lecciones introductorias; no completar todo el curso en este ciclo" },
        { n: "CS50x en español", u: "https://cs50xenespanol.github.io/", p: "Material en español", use: "Apoyo a los fundamentos" },
        { n: "Git + GitHub: Todo un sistema de control de versiones de cero", u: "https://www.udemy.com/course/git-github/", p: "Udemy, Fernando Herrera, pago", use: "Alternativa principal si prefiere video en español" },
        { n: "GitHub Skills", u: "https://skills.github.com/", p: "Gratuito", use: "Práctica interactiva" },
        { n: "MDN: primeros pasos", u: "https://developer.mozilla.org/es/docs/Learn_web_development/Getting_started", p: "Gratuito", use: "Configuración y fundamentos web" }
      ],
      sessions: [
        ["1 (primer bloque libre, día 2)", "VS Code, Node.js, Git, terminal", "Entorno funcionando"],
        ["2 (primer bloque libre, día 3)", "Diagnóstico de Misión TIC: variables, funciones, ciclos, condicionales", "10 ejercicios de lógica"],
        ["3 (segundo bloque libre, día 2)", "Informática, cliente-servidor e internet", "Resumen propio"],
        ["4 (segundo bloque libre, día 3)", "Git, ramas, commits y pull requests", "Primer repositorio"],
        ["5 (segundo bloque libre, día 4)", "Ejercicio independiente y revisión", "Programa publicado en GitHub"]
      ],
      criteria: "Crear un repositorio, trabajar en una rama, realizar commits, abrir un pull request y resolver un conflicto sencillo. Explicar qué ocurre cuando se escribe una dirección en el navegador. Identificar los conocimientos de Misión TIC que requieren refuerzo."
    },
    {
      id: 2, short: "Lógica y JavaScript", name: "Lógica y fundamentos de programación", malla: "02. Lógica y JavaScript",
      cycles: [2, 3, 4], hours: 60, deliverable: "Inventario en consola",
      note: "No avanzar a React sin bases suficientes en JavaScript.",
      cycleList: [
        { n: 2, title: "Programación básica", hours: 20, topics: [
          "Algoritmos y pseudocódigo.", "Variables y constantes.", "Tipos de datos y operadores aritméticos, lógicos y relacionales.",
          "Condicionales: if, else, switch.", "Ciclos: for, while, for...of.", "Funciones, parámetros y retorno.", "Alcance de variables (scope)."],
          practice: "Calculadora, conversiones, validaciones, clasificación de números y ejercicios con ciclos. Resolver problemas sin copiar soluciones." },
        { n: 3, title: "Programación intermedia", hours: 20, topics: [
          "Arrays y objetos.", "Métodos de strings y arrays.", "Destructuración, spread y rest.", "map, filter, reduce, find y some.",
          "Mutabilidad e inmutabilidad.", "Funciones de orden superior y callbacks.",
          "Programación orientada a objetos: clases, encapsulamiento, herencia, polimorfismo, abstracción y composición.", "Manejo de errores y debugging."],
          practice: "Manipular colecciones de productos, agrupar por categoría, calcular totales y validar entradas." },
        { n: 4, title: "Algoritmos y JavaScript avanzado", hours: 20, topics: [
          "Hoisting, closures y diferencias entre var, let y const.", "Promesas, async/await y event loop.", "Módulos: import y export.",
          "Recursividad básica.", "Pilas, colas, conjuntos y mapas.", "Algoritmos de búsqueda y ordenamiento.",
          "Complejidad temporal y espacial (Big O).", "Búsqueda lineal y binaria."],
          practice: "Invertir cadenas, detectar palíndromos, contar palabras repetidas, eliminar duplicados, encontrar el segundo mayor valor de un arreglo, simular una cola y explicar la complejidad de una solución." }
      ],
      sources: [
        { n: "JavaScript Moderno: Guía para dominar el lenguaje", u: "https://www.udemy.com/course/javascript-fernando-herrera/", p: "Udemy, Fernando Herrera, pago, español", use: "Curso principal sugerido" },
        { n: "JavaScript Moderno – Guía definitiva", u: "https://www.udemy.com/course/javascript-moderno-guia-definitiva-construye-10-proyectos/", p: "Udemy, Juan Pablo de la Torre, pago, español", use: "Alternativa orientada a proyectos" },
        { n: "freeCodeCamp en español", u: "https://www.freecodecamp.org/espanol/learn/", p: "Gratuito", use: "Fundamentos y práctica" },
        { n: "JavaScript.info", u: "https://es.javascript.info/", p: "Gratuito, español", use: "Referencia conceptual" },
        { n: "Exercism – JavaScript", u: "https://exercism.org/tracks/javascript", p: "Gratuito", use: "Ejercicios y calidad de código" },
        { n: "Codewars", u: "https://www.codewars.com/", p: "Opción gratuita", use: "Retos 8 kyu, luego 7 y 6 kyu" },
        { n: "VisuAlgo", u: "https://visualgo.net/en", p: "Gratuito", use: "Visualización de algoritmos" }
      ],
      project: { title: "Proyecto: inventario en consola", desc: "Crear un programa que permita agregar, eliminar, buscar y modificar productos y cantidades; calcular el valor total del inventario; validar entradas incorrectas y separar la lógica en funciones o módulos. No necesita interfaz gráfica ni base de datos." },
      criteria: "Resolver entre 40 y 60 ejercicios progresivos durante el módulo; explicar las soluciones y desarrollar el inventario sin que la IA escriba el código por él. Resolver un ejercicio nuevo sin ayuda y estimar la complejidad de una solución sencilla."
    },
    {
      id: 3, short: "HTML, CSS y DOM", name: "Fundamentos del desarrollo web", malla: "03. Desarrollo web",
      cycles: [5, 6], hours: 40, deliverable: "Control de gastos",
      cycleList: [
        { n: 5, title: "HTML y CSS", hours: 20, topics: [
          "HTML semántico, etiquetas, formularios, inputs y tablas.", "Accesibilidad básica (etiquetas, teclado, contraste).",
          "Selectores, especificidad, cascada y box model.", "Flexbox, CSS Grid y diseño responsive.", "Media queries y herramientas de desarrollo del navegador."],
          practice: "Construir una página de presentación o catálogo de servicios adaptable a móviles." },
        { n: 6, title: "JavaScript en el navegador", hours: 20, topics: [
          "DOM y manipulación de elementos.", "Eventos, formularios y validación.", "LocalStorage y SessionStorage.",
          "JSON, Fetch y consumo de APIs.", "Estados de carga y manejo de errores.", "Introducción a Vite."] }
      ],
      sources: [
        { n: "MDN – Aprende desarrollo web", u: "https://developer.mozilla.org/es/docs/Learn_web_development", p: "Gratuito", use: "Referencia principal gratuita" },
        { n: "freeCodeCamp – Diseño web adaptable", u: "https://www.freecodecamp.org/espanol/learn/", p: "Gratuito", use: "Práctica gratuita" },
        { n: "Codecademy – Learn HTML", u: "https://www.codecademy.com/learn/learn-html", p: "Básico gratuito", use: "Acceso básico gratuito, algunas funciones de pago" },
        { n: "Codecademy – Learn CSS", u: "https://www.codecademy.com/learn/learn-css", p: "Básico gratuito", use: "Acceso básico gratuito, algunas funciones de pago" },
        { n: "Frontend Mentor", u: "https://www.frontendmentor.io/", p: "Opción gratuita", use: "Retos de diseño con opción gratuita" }
      ],
      project: { title: "Proyecto de portafolio 1: control de gastos", items: [
        "Registrar ingresos y gastos ficticios.", "Editar, eliminar y filtrar movimientos por categoría.", "Calcular ingresos, gastos y saldo.",
        "Persistir información con LocalStorage.", "Diseñar una interfaz responsive y accesible.",
        "Documentar en README y publicar en GitHub Pages o Vercel, según condiciones vigentes."],
        links: [["GitHub Pages", "https://pages.github.com/"], ["Vercel", "https://vercel.com/"]],
        visual: "Dashboard con tres indicadores (ingresos, gastos, saldo), tabla de movimientos y formulario para agregar un movimiento. Utilizar datos de demostración." },
      criteria: "Construir una funcionalidad nueva desde cero con HTML, CSS y JavaScript; explicar eventos, persistencia y Fetch; corregir un error utilizando DevTools. La aplicación debe funcionar sin depender de React."
    },
    {
      id: 4, short: "React y TypeScript", name: "Frontend profesional con React y TypeScript", malla: "04. React y TypeScript",
      cycles: [7, 8, 9], hours: 60, deliverable: "Frontend administrativo",
      cycleList: [
        { n: 7, title: "TypeScript", hours: 20, topics: [
          "Tipos primitivos, interfaces y type aliases.", "Tipado de objetos, funciones y arrays.", "Tipos opcionales, union types e inferencia.",
          "Generics y narrowing.", "Diferencias entre any, unknown y never.", "tsconfig y modo estricto."],
          practice: "Migrar funciones y modelos del inventario a TypeScript." },
        { n: 8, title: "React", hours: 20, topics: [
          "Componentes funcionales y JSX.", "Props, state y renderizado condicional.", "Listas y keys.", "Ciclo de renderizado.",
          "Hooks: useState, useEffect y useRef.", "Formularios controlados y comunicación entre componentes.", "React Router."],
          practice: "Crear componentes de listado, formulario y detalle de productos." },
        { n: 9, title: "React intermedio", hours: 20, topics: [
          "Context API y custom hooks.", "Consumo de APIs REST.", "Introducción a TanStack Query (opcional si falta tiempo).",
          "Estados de carga, error y ausencia de datos.", "Validación de formularios.", "Organización de componentes y servicios.",
          "Introducción a pruebas de componentes y rendimiento."] }
      ],
      sources: [
        { n: "React: De cero a experto", u: "https://www.udemy.com/course/react-cero-experto/", p: "Udemy, Fernando Herrera, pago, español", use: "Seleccionar las secciones del pensum; no es necesario ver todo inicialmente" },
        { n: "React y TypeScript – La guía completa", u: "https://www.udemy.com/course/react-de-principiante-a-experto-creando-mas-de-10-aplicaciones/", p: "Udemy, Juan Pablo de la Torre, pago", use: "Alternativa basada en proyectos" },
        { n: "Full Stack Open", u: "https://fullstackopen.com/es/", p: "Universidad de Helsinki, gratuito", use: "Partes 0, 1, 2 y temas básicos de TypeScript de la parte 9" },
        { n: "React: documentación en español", u: "https://es.react.dev/learn", p: "Gratuito", use: "Referencia principal" },
        { n: "TypeScript Handbook", u: "https://www.typescriptlang.org/docs/handbook/intro.html", p: "Gratuito", use: "Referencia técnica" }
      ],
      project: { title: "Proyecto de portafolio 2: StockManager", desc: "Sistema de administración de productos con dashboard, listado, buscador, filtros, paginación, formularios, rutas y componentes reutilizables. Utilizar inicialmente una API simulada; se conectará al backend real en el módulo 6.",
        visual: "Menú lateral, indicadores de productos/categorías/stock bajo, tabla de productos con estado, formulario de creación y edición." },
      criteria: "Construir una interfaz React y TypeScript sin copiar un tutorial; explicar props, state, renderizado, hooks y manejo de errores; añadir una funcionalidad nueva a StockManager."
    },
    {
      id: 5, short: "PostgreSQL y SQL", name: "Bases de datos relacionales y SQL", malla: "05. Bases de datos y SQL",
      cycles: [10, 11], hours: 40, deliverable: "Modelo relacional y consultas",
      cycleList: [
        { n: 10, title: "Fundamentos", hours: 20, topics: [
          "Bases de datos relacionales y no relacionales.", "Tablas, columnas y tipos de datos.", "Primary keys y foreign keys.",
          "Relaciones 1:1, 1:N y N:M.", "Diagramas entidad-relación y normalización.", "Constraints: NOT NULL, UNIQUE, CHECK.",
          "Instalación de PostgreSQL y cliente DBeaver.", "Operaciones CRUD en SQL."] },
        { n: 11, title: "Consultas SQL", hours: 20, topics: [
          "SELECT, WHERE, ORDER BY.", "INSERT, UPDATE, DELETE.", "GROUP BY, HAVING.", "COUNT, SUM, AVG, MIN, MAX.", "INNER JOIN, LEFT JOIN.",
          "Subconsultas y Common Table Expressions (CTE).", "Índices y propósito.", "Transacciones y propiedades ACID.", "Introducción a EXPLAIN."] }
      ],
      sources: [
        { n: "SQL de cero: Tu guía práctica con PostgreSQL", u: "https://www.udemy.com/course/sql-de-cero/", p: "Udemy, Fernando Herrera, de pago", use: "Seleccionar las secciones esenciales" },
        { n: "SQLBolt", u: "https://sqlbolt.com/", p: "Gratuito", use: "Ejercicios interactivos" },
        { n: "PostgreSQL: tutorial oficial", u: "https://www.postgresql.org/docs/current/tutorial.html", p: "Gratuito", use: "Referencia oficial" },
        { n: "DBeaver Community", u: "https://dbeaver.io/", p: "Gratuito", use: "Cliente de base de datos" }
      ],
      project: { title: "Proyecto: base de datos comercial", desc: "Modelo entidad-relación propuesto. Guardar el precio unitario de cada pedido para conservar el historial de ventas aunque cambie el precio del producto.",
        practice: "Productos más vendidos, clientes con más compras, ventas de un mes, productos con poco stock y transacciones para actualizar inventario." },
      er: {
        entities: [
          { name: "USUARIOS", fields: [["id", "int", "PK"], ["nombre", "string", ""], ["email", "string", ""]] },
          { name: "PEDIDOS", fields: [["id", "int", "PK"], ["usuario_id", "int", "FK"], ["fecha", "date", ""]] },
          { name: "DETALLE_PEDIDO", fields: [["id", "int", "PK"], ["pedido_id", "int", "FK"], ["producto_id", "int", "FK"], ["cantidad", "int", ""], ["precio_unitario", "decimal", ""]] },
          { name: "PRODUCTOS", fields: [["id", "int", "PK"], ["nombre", "string", ""], ["precio", "decimal", ""], ["stock", "int", ""]] }
        ],
        relations: [["USUARIOS", "1 : N", "PEDIDOS", "realiza"], ["PEDIDOS", "1 : N", "DETALLE_PEDIDO", "contiene"], ["PRODUCTOS", "1 : N", "DETALLE_PEDIDO", "incluye"]]
      },
      criteria: "Resolver al menos 30 ejercicios de SQL sin ORM. Crear el modelo relacional, explicar las restricciones y escribir consultas con JOIN y agrupaciones. Demostrar una transacción sencilla."
    },
    {
      id: 6, short: "Node.js y backend", name: "Backend y APIs REST", malla: "06. Backend y APIs",
      cycles: [12, 13, 14], hours: 60, deliverable: "Inventario Full Stack",
      cycleList: [
        { n: 12, title: "Node.js y Express", hours: 20, topics: [
          "Runtime y funcionamiento de Node.js.", "npm, package.json y dependencias de desarrollo/producción.", "Variables de entorno.",
          "Servidores y arquitectura cliente-servidor.", "Principios REST y métodos GET, POST, PUT, PATCH, DELETE.", "Códigos de estado HTTP.",
          "Rutas, parámetros y query parameters.", "Middlewares."],
          practice: "API CRUD de productos inicialmente en memoria." },
        { n: 13, title: "Arquitectura y persistencia", hours: 20, topics: [
          "Separación de responsabilidades.", "Controllers, services y repositories.", "Inyección de dependencias: concepto básico.",
          "Principios SOLID, DRY, KISS y YAGNI (introducción aplicada).", "Conexión a PostgreSQL desde Node.js y consultas parametrizadas.",
          "ORM: Prisma y migraciones.", "Validación de datos y manejo centralizado de excepciones.", "Paginación, filtros y ordenamiento."],
          practice: "Sustituir la persistencia en memoria por PostgreSQL y organizar la API en capas." },
        { n: 14, title: "Autenticación y seguridad", hours: 20, topics: [
          "Autenticación vs. autorización.", "Hashing de contraseñas utilizando librerías mantenidas.",
          "Sesiones, cookies y JWT (comparación básica; implementar un enfoque).", "Roles, permisos y protección de rutas.",
          "CORS y fundamentos de CSRF.", "Prevención de SQL Injection y XSS.", "Manejo seguro de credenciales y variables de entorno.", "Swagger/OpenAPI y Postman."],
          practice: "Autenticar usuarios y verificar que no puedan acceder a recursos sin permiso. No usar contraseñas reales ni publicar secretos en GitHub." }
      ],
      sources: [
        { n: "NodeJS: De cero a experto – Fernando Herrera", u: "https://www.udemy.com/course/nodejs-de-cero-a-experto/", p: "Udemy, pago, español", use: "" },
        { n: "Full Stack Open – partes 3, 4 y 5", u: "https://fullstackopen.com/es/", p: "Gratuito", use: "Adaptar los ejemplos al stack PostgreSQL cuando corresponda" },
        { n: "Node.js Learn", u: "https://nodejs.org/en/learn", p: "Gratuito", use: "" },
        { n: "Express", u: "https://expressjs.com/", p: "Gratuito", use: "" },
        { n: "Prisma", u: "https://www.prisma.io/docs", p: "Gratuito", use: "" },
        { n: "OWASP Top 10", u: "https://owasp.org/www-project-top-ten/", p: "Gratuito", use: "" },
        { n: "Postman Learning Center", u: "https://learning.postman.com/", p: "Gratuito", use: "" }
      ],
      arch: {
        layers: [["Frontend", "React + TypeScript"], ["API REST", "Controllers"], ["Services", "Reglas de negocio"], ["Repositories", "ORM"], ["PostgreSQL", "Base de datos"]],
        firstLink: "HTTP / JSON",
        note: "Arquitectura monolítica organizada por capas. No es necesario construir microservicios ni implementar patrones complejos sin un problema que los justifique."
      },
      project: { title: "Proyecto: StockManager Full Stack", desc: "Conectar el frontend del módulo 4 a la API real. Implementar usuarios, productos, categorías, movimientos de inventario y permisos de administrador y usuario. Incluir validaciones, manejo de errores y documentación de los endpoints." },
      criteria: "Crear un endpoint nuevo con persistencia, probarlo, explicar las capas, diferenciar 401 de 403 y demostrar que los permisos se validan en el servidor."
    },
    {
      id: 7, short: "Testing y DevOps", name: "Calidad de software y prácticas profesionales", malla: "07. Calidad y prácticas profesionales",
      cycles: [15, 16], hours: 40, deliverable: "Pruebas, Docker y CI",
      cycleList: [
        { n: 15, title: "Calidad y pruebas", hours: 20, topics: [
          "Clean Code: nombres, funciones pequeñas y responsabilidades claras.", "Refactoring y code reviews.", "ESLint y Prettier.",
          "Pruebas unitarias y de integración.", "Introducción a pruebas end-to-end.", "Mocks, fixtures y datos de prueba.",
          "Introducción a TDD.", "Debugging, breakpoints y logging."],
          practice: "Agregar pruebas a las reglas de inventario, validaciones y endpoints; probar un componente React y un flujo crítico." },
        { n: 16, title: "DevOps y trabajo en equipo", hours: 20, topics: [
          "Metodologías ágiles: Scrum y Kanban.", "Historias de usuario y criterios de aceptación.", "Estimación, gestión de issues y priorización.",
          "Pull requests y code reviews.", "Docker: imágenes, contenedores y Docker Compose.", "Ambientes de desarrollo, testing y producción.",
          "CI/CD y GitHub Actions.", "Despliegue de aplicaciones y variables de entorno."] }
      ],
      sourcesTitle: "Fuentes gratuitas",
      sources: [
        { n: "Vitest", u: "https://vitest.dev/guide/", p: "Gratuito", use: "Pruebas unitarias" },
        { n: "Testing Library", u: "https://testing-library.com/", p: "Gratuito", use: "Pruebas de frontend" },
        { n: "Playwright", u: "https://playwright.dev/", p: "Gratuito", use: "Pruebas end-to-end" },
        { n: "Docker", u: "https://docs.docker.com/get-started/", p: "Gratuito", use: "Contenedores" },
        { n: "GitHub Actions", u: "https://docs.github.com/es/actions", p: "Gratuito", use: "CI/CD" },
        { n: "Full Stack Open", u: "https://fullstackopen.com/es/", p: "Gratuito", use: "Testing, CI/CD y contenedores: partes relevantes de 4, 5, 11 y 12" },
        { n: "Scrum Guide", u: "https://scrumguides.org/", p: "Gratuito", use: "Metodologías ágiles" }
      ],
      criteria: "Agregar pruebas automatizadas, configurar un pipeline que ejecute lint y tests al abrir un pull request y ejecutar la aplicación con su base de datos usando Docker Compose. Realizar un code review y explicar una mejora de calidad aplicada al proyecto. Si falta tiempo, priorizar pruebas, Git y un despliegue sencillo; Docker y E2E pueden reforzarse después."
    },
    {
      id: 8, short: "Proyecto final", name: "Proyecto final de ingeniería de software", malla: "08. Proyecto final",
      cycles: [17, 18], hours: 40, deliverable: "ShiftManager MVP",
      note: "ShiftManager: sistema de gestión de empleados, turnos y novedades laborales. Se propone un problema relacionado con la experiencia laboral del estudiante. Utilizar exclusivamente datos ficticios, sin información ni sistemas privados de su empleador.",
      cycleList: [
        { n: 17, title: "ShiftManager: primera fase", hours: 20, plan: "Requisitos y criterios de aceptación, diagrama de datos, repositorio, diseño básico, empleados y turnos, reutilización de componentes y arquitectura del inventario.", topics: [
          "Requisitos y criterios de aceptación.", "Diagrama de datos.", "Repositorio.", "Diseño básico.", "Empleados y turnos.",
          "Reutilización de componentes y arquitectura del inventario."] },
        { n: 18, title: "ShiftManager: segunda fase", hours: 20, plan: "Solicitudes y aprobaciones, autorización, pruebas críticas, corrección de errores, documentación, despliegue y preparación de la demostración.", topics: [
          "Solicitudes y aprobaciones.", "Autorización.", "Pruebas críticas.", "Corrección de errores.", "Documentación.", "Despliegue.", "Preparación de la demostración."] }
      ],
      requirements: [
        ["Usuarios", "Inicio de sesión y cuentas de demostración", "MVP"],
        ["Empleados", "Crear, editar, consultar y desactivar", "MVP"],
        ["Turnos", "Asignar turnos diurnos, nocturnos y descansos", "MVP"],
        ["Solicitudes", "Solicitar cambios de turno", "MVP"],
        ["Aprobaciones", "Aprobar o rechazar solicitudes", "MVP"],
        ["Roles", "Administrador, supervisor y empleado", "MVP, permisos mínimos"],
        ["Calendario", "Visualizar jornadas y descansos", "Básico en MVP, avanzado opcional"],
        ["Reportes", "Consultar horas y jornadas", "Opcional"],
        ["Inteligencia artificial", "Integración con una API de IA", "Opcional, después del MVP"]
      ],
      visual: "Panel administrativo con menú lateral (Dashboard, Empleados, Turnos, Solicitudes y Reportes), indicadores de personal, tabla o calendario semanal y leyenda diurno/nocturno/libre.",
      tech: ["React y TypeScript.", "Node.js y Express.", "PostgreSQL y migraciones.", "API REST documentada con OpenAPI.",
        "Autenticación, autorización y validación de datos.", "Pruebas unitarias y de integración de flujos críticos.", "GitHub Actions.",
        "Docker y Docker Compose.", "Aplicación desplegada según presupuesto y condiciones del proveedor.",
        "README con instalación, ejecución, pruebas, demo y decisiones técnicas.", "Diagrama de arquitectura y modelo de datos."],
      planNote: "El alcance de 40 horas presupone reutilizar código propio y patrones ya comprendidos. Si es necesario, reducir funcionalidades no esenciales o añadir ciclos de refuerzo. No sacrificar seguridad ni comprensión para terminar en una fecha determinada.",
      sources: [],
      criteria: "Demostrar el flujo completo de asignación de turno, solicitud de cambio y aprobación. Explicar decisiones técnicas, modificar una funcionalidad durante una revisión y ejecutar las pruebas. El proyecto debe poder ser instalado por otra persona siguiendo el README."
    },
    {
      id: 9, short: "Entrevistas", name: "Preparación para entrevistas técnicas", malla: "09. Entrevistas técnicas",
      cycles: [19, 20], hours: 40, deliverable: "Entrevistas simuladas",
      note: "La preparación debe comenzar desde los primeros módulos. Estos ciclos se dedican a consolidar, practicar entrevistas y corregir debilidades.",
      cycleList: [
        { n: 19, title: "Entrevistas y ejercicios", hours: 20, topics: [
          "Repasar fundamentos, JavaScript, TypeScript y estructuras de datos.", "Resolver problemas de código con tiempo limitado.",
          "Practicar SQL sin ORM.", "Repasar React, APIs y arquitectura.", "Realizar una entrevista simulada y registrar retroalimentación."] },
        { n: 20, title: "Refuerzo y preparación laboral", hours: 20, topics: [
          "Reforzar los temas con menor calificación.", "Practicar debugging y explicación de decisiones técnicas.",
          "Resolver una prueba técnica pequeña e independiente.", "Realizar una segunda entrevista simulada.", "Actualizar CV, GitHub, portafolio y perfil profesional."] }
      ],
      sourcesTitle: "Plataformas para practicar",
      sources: [
        { n: "HackerRank", u: "https://www.hackerrank.com/", p: "Práctica", use: "JavaScript, SQL y resolución de problemas" },
        { n: "LeetCode", u: "https://leetcode.com/", p: "Práctica", use: "Problemas Easy inicialmente" },
        { n: "Codewars", u: "https://www.codewars.com/", p: "Práctica", use: "Retos 8, 7 y 6 kyu" },
        { n: "Exercism", u: "https://exercism.org/tracks/javascript", p: "Práctica", use: "Mejorar calidad de soluciones" },
        { n: "GreatFrontEnd", u: "https://www.greatfrontend.com/", p: "Práctica", use: "Preguntas y ejercicios de frontend; revisar recursos gratuitos" }
      ],
      sourcesNote: "No es necesario comenzar con programación dinámica o grafos avanzados. Primero dominar problemas sencillos, casos límite y complejidad.",
      criteria: "Poder resolver problemas nuevos sin IA, explicar el razonamiento, escribir consultas SQL correctas y defender el diseño del proyecto. Utilizar la rúbrica de evaluación de la sección 8 y repetir la simulación si se identifican vacíos."
    }
  ],
  questionsIntro: "Marcar una pregunta únicamente cuando se pueda explicar con palabras propias, dar un ejemplo y responder una repregunta sin ayuda. El objetivo no es memorizar definiciones.",
  questionCats: [
    { id: "fund", name: "Fundamentos de programación", qs: [
      ["¿Qué es una variable y qué tipos de datos existen?", "Un nombre que referencia un valor en memoria. En JS: primitivos (string, number, bigint, boolean, undefined, null, symbol) y objetos (incluye arrays y funciones)."],
      ["¿Cuál es la diferencia entre un parámetro y un argumento?", "El parámetro es la variable declarada en la definición de la función; el argumento es el valor concreto que se pasa al llamarla."],
      ["¿Qué es la recursividad?", "Una función que se llama a sí misma sobre un problema más pequeño. Necesita un caso base que detenga las llamadas; sin él se desborda la pila."],
      ["¿Qué significa complejidad O(n) y O(log n)?", "O(n): el trabajo crece proporcional al tamaño de la entrada (recorrer un arreglo). O(log n): crece lentamente porque el problema se divide en cada paso (búsqueda binaria)."],
      ["¿Cuál es la diferencia entre una pila y una cola?", "Pila: LIFO, el último en entrar es el primero en salir (deshacer, call stack). Cola: FIFO, el primero en entrar es el primero en salir (turnos, tareas)."],
      ["¿Qué es la programación orientada a objetos?", "Un paradigma que modela el software como objetos que agrupan estado (atributos) y comportamiento (métodos), creados a partir de clases o prototipos."],
      ["¿Cuáles son los cuatro pilares de la POO?", "Encapsulamiento, abstracción, herencia y polimorfismo. Dar un ejemplo propio de cada uno."],
      ["¿Cuándo utilizar composición en lugar de herencia?", "Cuando la relación es “tiene un” en lugar de “es un”, o cuando se quiere combinar comportamientos sin jerarquías rígidas. Reduce acoplamiento."]
    ] },
    { id: "js", name: "JavaScript y TypeScript", qs: [
      ["¿Cuál es la diferencia entre var, let y const?", "var tiene alcance de función y se eleva inicializada como undefined. let y const tienen alcance de bloque; const no permite reasignar la referencia (el objeto sí puede mutar)."],
      ["¿Cuál es la diferencia entre == y ===?", "== compara con conversión de tipos (coerción); === compara valor y tipo sin conversión. Preferir ===."],
      ["¿Qué diferencia hay entre null y undefined?", "undefined: una variable declarada sin valor o una propiedad inexistente. null: ausencia de valor asignada intencionalmente."],
      ["¿Cómo funcionan map, filter y reduce?", "map transforma cada elemento y devuelve un arreglo del mismo tamaño; filter devuelve los que cumplen una condición; reduce acumula los elementos en un solo valor. Ninguno muta el original."],
      ["¿Qué es un closure?", "Una función que recuerda las variables del ámbito donde fue creada, aunque se ejecute fuera de él. Útil para encapsular estado privado."],
      ["¿Qué es el hoisting?", "El comportamiento por el que las declaraciones se registran antes de ejecutar el código. Las funciones declaradas se pueden usar antes; let/const existen pero están en la zona muerta temporal."],
      ["¿Cómo funciona el event loop?", "JS ejecuta en un solo hilo con una pila de llamadas. Las tareas asíncronas terminan en colas; cuando la pila queda vacía, el event loop procesa primero las microtareas (promesas) y luego las macrotareas (timers, eventos)."],
      ["¿Qué es una promesa y cómo funciona async/await?", "Una promesa representa un valor futuro: pendiente, cumplida o rechazada. async/await es sintaxis sobre promesas que permite escribir código asíncrono de forma secuencial, con try/catch para errores."],
      ["¿Qué diferencia hay entre interface y type?", "Ambos describen formas de datos. interface se puede extender y fusionar por declaración; type permite uniones, intersecciones y tipos primitivos o mapeados."],
      ["¿Para qué sirven los generics?", "Permiten escribir funciones, clases o tipos reutilizables que conservan el tipo concreto con el que se usan, por ejemplo function primero<T>(xs: T[]): T."]
    ] },
    { id: "front", name: "Frontend y React", qs: [
      ["¿Qué es el DOM?", "La representación en árbol de objetos del documento HTML que el navegador expone para leer y modificar la página con JavaScript."],
      ["¿Cuál es la diferencia entre Flexbox y Grid?", "Flexbox distribuye elementos en una dimensión (fila o columna). Grid organiza en dos dimensiones (filas y columnas a la vez)."],
      ["¿Qué son las props y el state?", "Props: datos que un componente recibe de su padre, de solo lectura. State: datos internos que el componente gestiona y que, al cambiar, provocan un nuevo renderizado."],
      ["¿Qué provoca un nuevo renderizado en React?", "Un cambio de state, nuevas props al re-renderizarse el padre o un cambio en un contexto consumido."],
      ["¿Cómo funciona useEffect?", "Ejecuta efectos secundarios después del renderizado. El arreglo de dependencias controla cuándo se repite y la función devuelta limpia el efecto anterior."],
      ["¿Qué es un componente controlado?", "Un campo de formulario cuyo valor está en el state de React y se actualiza mediante onChange; React es la fuente de verdad."],
      ["¿Qué son los custom hooks?", "Funciones que empiezan por use y combinan otros hooks para reutilizar lógica con estado entre componentes."],
      ["¿Cuándo utilizar Context API?", "Para datos que muchos componentes necesitan a distintos niveles (usuario autenticado, tema, idioma) y así evitar pasar props por muchos niveles."]
    ] },
    { id: "back", name: "Backend y arquitectura", qs: [
      ["¿Qué es una API REST?", "Una interfaz que expone recursos mediante URLs y usa los métodos HTTP (GET, POST, PUT, PATCH, DELETE), sin estado entre peticiones y con representaciones como JSON."],
      ["¿Cuál es la diferencia entre PUT y PATCH?", "PUT reemplaza el recurso completo; PATCH modifica solo los campos enviados."],
      ["¿Cuál es la diferencia entre 401 y 403?", "401: no autenticado (falta o es inválida la credencial). 403: autenticado pero sin permiso para ese recurso."],
      ["¿Qué es un middleware?", "Una función que se ejecuta entre la petición y la respuesta; puede leerlas, modificarlas, cortar el flujo o pasar al siguiente (autenticación, logs, validación)."],
      ["¿Cuál es la diferencia entre autenticación y autorización?", "Autenticación verifica quién eres; autorización decide qué puedes hacer."],
      ["¿Cómo se almacenan correctamente las contraseñas?", "Nunca en texto plano: con un hash lento y con sal (bcrypt, argon2) mediante una librería mantenida. Se compara el hash, no se descifra."],
      ["¿Qué es la inyección de dependencias?", "Entregar a un módulo las dependencias que necesita desde fuera en lugar de crearlas dentro. Facilita pruebas y reduce acoplamiento."],
      ["¿Qué son los principios SOLID?", "Responsabilidad única, abierto/cerrado, sustitución de Liskov, segregación de interfaces e inversión de dependencias."],
      ["¿Cómo manejarías errores en una API?", "Validar entradas, lanzar errores con tipo, centralizarlos en un middleware que responda con un código HTTP adecuado y un mensaje claro, y registrar detalles sin exponerlos al cliente."],
      ["¿Qué diferencia hay entre un monolito y los microservicios?", "Monolito: una sola aplicación desplegable. Microservicios: servicios independientes que se comunican por red; más flexibles a escala, pero con más complejidad operativa."]
    ] },
    { id: "db", name: "Bases de datos", qs: [
      ["¿Qué diferencia hay entre SQL y NoSQL?", "SQL: datos en tablas con esquema y relaciones, consultas con SQL y transacciones ACID. NoSQL: modelos flexibles (documentos, clave-valor, grafos) orientados a escala o a esquemas cambiantes."],
      ["¿Qué son las claves primarias y foráneas?", "La primaria identifica de forma única cada fila. La foránea referencia la primaria de otra tabla y mantiene la integridad de la relación."],
      ["¿Cuál es la diferencia entre INNER JOIN y LEFT JOIN?", "INNER JOIN devuelve solo filas con coincidencia en ambas tablas. LEFT JOIN devuelve todas las de la izquierda y NULL donde no hay coincidencia."],
      ["¿Qué es la normalización?", "Organizar tablas para reducir redundancia y anomalías de actualización, siguiendo formas normales (1FN, 2FN, 3FN)."],
      ["¿Cómo funciona un índice?", "Una estructura (normalmente un árbol B) que permite encontrar filas sin recorrer toda la tabla. Acelera lecturas y hace un poco más lentas las escrituras."],
      ["¿Qué es una transacción?", "Un conjunto de operaciones que se ejecutan como una unidad: o se confirman todas (COMMIT) o ninguna (ROLLBACK)."],
      ["¿Qué significan las propiedades ACID?", "Atomicidad, Consistencia, Aislamiento y Durabilidad."],
      ["¿Qué ventajas y desventajas tiene utilizar un ORM?", "Ventajas: productividad, tipado, migraciones y menos SQL repetitivo. Desventajas: consultas menos eficientes u opacas y riesgo de no entender el SQL generado."]
    ] },
    { id: "ops", name: "Git, testing y DevOps", qs: [
      ["¿Cuál es la diferencia entre git fetch y git pull?", "fetch descarga los cambios remotos sin integrarlos; pull hace fetch y además merge (o rebase) en la rama actual."],
      ["¿Qué es un merge conflict?", "Ocurre cuando dos ramas modifican las mismas líneas y Git no puede decidir automáticamente; se resuelve editando el archivo y confirmando."],
      ["¿Qué diferencia hay entre merge y rebase?", "merge une historias con un commit de unión y conserva la historia real. rebase reaplica los commits sobre otra base y deja una historia lineal; no se debe usar sobre ramas compartidas."],
      ["¿Qué es un pull request?", "Una solicitud para integrar cambios de una rama en otra, donde el equipo revisa, comenta y ejecuta verificaciones antes de fusionar."],
      ["¿Qué diferencia hay entre una prueba unitaria y una de integración?", "La unitaria verifica una pieza aislada (una función). La de integración verifica que varias piezas funcionen juntas (endpoint + base de datos)."],
      ["¿Qué es un contenedor Docker?", "Un proceso aislado que empaqueta la aplicación con sus dependencias a partir de una imagen, para ejecutarse igual en cualquier entorno."],
      ["¿Qué significa CI/CD?", "Integración continua: compilar y probar automáticamente cada cambio. Entrega/despliegue continuo: llevar automáticamente los cambios validados a un entorno."],
      ["¿Qué revisarías al hacer un code review?", "Que cumpla el requisito, legibilidad, nombres, casos límite, manejo de errores, seguridad, pruebas y que no introduzca duplicación innecesaria."]
    ] }
  ],
  mockInterview: [["10 min", "Presentación y experiencia"], ["15 min", "Preguntas conceptuales"], ["25 min", "Live coding en JavaScript"], ["15 min", "Ejercicios SQL"], ["15 min", "Explicación de arquitectura de un proyecto"], ["10 min", "Debugging y retroalimentación"]],
  schedule: [
    [1, "1–21", "Herramientas, Git y diagnóstico", 20], [2, "22–42", "Programación básica", 40], [3, "43–63", "JavaScript intermedio", 60],
    [4, "64–84", "Algoritmos y asincronía", 80], [5, "85–105", "HTML y CSS", 100], [6, "106–126", "DOM, Fetch y aplicación web", 120],
    [7, "127–147", "TypeScript", 140], [8, "148–168", "React básico", 160], [9, "169–189", "React intermedio y proyecto", 180],
    [10, "190–210", "Modelado relacional", 200], [11, "211–231", "Consultas SQL", 220], [12, "232–252", "Node.js y Express", 240],
    [13, "253–273", "Arquitectura y persistencia", 260], [14, "274–294", "Autenticación y seguridad", 280], [15, "295–315", "Calidad y testing", 300],
    [16, "316–336", "DevOps y trabajo en equipo", 320], [17, "337–357", "ShiftManager: primera fase", 340], [18, "358–378", "ShiftManager: segunda fase", 360],
    [19, "379–399", "Entrevistas y ejercicios", 380], [20, "400–420", "Refuerzo y preparación laboral", 400]
  ],
  cyclePattern: "Si el ciclo comienza con el primer día de turno diurno, las jornadas de estudio son los días 9, 10, 19, 20 y 21. Los días 8 y 18 son de recuperación. Si la fecha inicial cae en otro punto de la rotación, ajustar el calendario. Cada jornada equivale a cuatro horas planificadas.",
  milestones: [["Mes 1", "Entorno y Git"], ["Mes 3", "Fundamentos de programación"], ["Mes 4–5", "Primera aplicación web"], ["Mes 6–7", "Frontend con React"], ["Mes 8", "Fundamentos de SQL"], ["Mes 10", "Aplicación Full Stack"], ["Mes 11", "Pruebas y prácticas profesionales"], ["Mes 12–13", "Proyecto final de portafolio"], ["Mes 14", "Preparación para entrevistas junior"]],
  milestonesNote: "Los plazos son orientativos y pueden ampliarse. Comenzar a postularse antes si se cumplen las competencias de la vacante.",
  platforms: [
    ["Udemy", "https://www.udemy.com/", "Pago por curso", "Preferida para su horario; adquirir cursos en promoción"],
    ["freeCodeCamp", "https://www.freecodecamp.org/espanol/learn/", "Gratuito", "Ejercicios y fundamentos"],
    ["Full Stack Open", "https://fullstackopen.com/es/", "Gratuito", "Formación Full Stack después de los fundamentos; consultar condiciones del certificado"],
    ["Harvard CS50", "https://cs50.harvard.edu/x/", "Gratuito para estudiar", "Fundamentos de informática"],
    ["Codecademy", "https://www.codecademy.com/", "Gratis limitado / suscripción", "Práctica interactiva"],
    ["Coursera", "https://www.coursera.org/", "Generalmente suscripción o pago", "Certificación opcional"],
    ["SENA", "https://www.sena.edu.co/", "Formación gratuita", "Alternativa en Colombia; revisar horarios y convocatorias"],
    ["MDN", "https://developer.mozilla.org/es/", "Gratuito", "Documentación y aprendizaje web"],
    ["Platzi", "https://platzi.com/", "Suscripción", "Alternativa en español"]
  ],
  purchase: {
    intro: "Combinar cursos individuales de Udemy con recursos gratuitos. El estudiante tiene 14 de cada 21 días sin estudio; por ello una suscripción mensual podría tener menor aprovechamiento.",
    items: [
      ["Certificado Full Stack de IBM en Coursera", "https://www.coursera.org/professional-certificates/ibm-full-stack-cloud-developer/", "Revisar temario; incluye tecnologías adicionales a este stack, como Python y Django."],
      ["Especialización Full Stack de Meta", "https://www.coursera.org/specializations/meta-full-stack-developer", "Revisar temario; incluye Python/Django en backend y no se alinea completamente con Node.js."],
      ["Codecademy Full Stack Engineer", "https://www.codecademy.com/learn/paths/full-stack-engineer-career-path", "Ruta profesional con opciones de pago."]
    ],
    note: "Los cursos, condiciones de acceso, enlaces, precios, idioma y certificados pueden cambiar. Esta guía conserva los enlaces de referencia de la propuesta original y no constituye una comprobación de precios o disponibilidad en tiempo real. Si alguno cambia, buscar el título o instructor en la plataforma y revisar que cubra los temas antes de comprar."
  },
  budget: {
    intro: "Todos los valores se expresan en pesos colombianos (COP). Son presupuestos de referencia, no cotizaciones vigentes.",
    courses: [
      { id: "git", n: "Git y GitHub", u: "https://www.udemy.com/course/git-github/", when: "Módulo 1, opcional si aprende gratis", price: 45000, sel: false },
      { id: "js", n: "JavaScript Moderno", u: "https://www.udemy.com/course/javascript-fernando-herrera/", when: "Módulo 2", price: 45000, sel: true },
      { id: "react", n: "React: De cero a experto", u: "https://www.udemy.com/course/react-cero-experto/", when: "Módulo 4", price: 45000, sel: true },
      { id: "sql", n: "SQL con PostgreSQL", u: "https://www.udemy.com/course/sql-de-cero/", when: "Módulo 5", price: 45000, sel: true },
      { id: "node", n: "Node.js: De cero a experto", u: "https://www.udemy.com/course/nodejs-de-cero-a-experto/", when: "Módulo 6", price: 45000, sel: true },
      { id: "extra", n: "Curso adicional de TypeScript o Docker", u: "", when: "Opcional", price: 45000, sel: false }
    ],
    scenarios: [
      "Ruta con recursos gratuitos: $0 en cursos (pueden existir costos de internet, equipo y hosting).",
      "Cinco cursos a $30.000–$100.000 cada uno: $150.000–$500.000.",
      "Ejemplo base: 5 × $45.000 = $225.000.",
      "Con sexto curso opcional: $270.000 al precio de ejemplo.",
      "Bootcamp mencionado en la propuesta original: $12.000.000.",
      "Diferencia ilustrativa entre bootcamp y cinco cursos: $11.775.000. No implica que las modalidades ofrezcan servicios equivalentes ni que se eviten obligaciones contractuales."
    ],
    bootcamp: 12000000,
    calcNote: "Separar costos de cursos de equipo, internet, hosting y mentorías. No recomendar comprar todos los cursos de inmediato."
  },
  ai: {
    intro: "No utilizar la IA para producir todas las soluciones. Intentar primero, leer documentación, pedir una pista, verificar y explicar lo aprendido. No enviar secretos, contraseñas, datos del empleador ni datos de clientes.",
    prompt: "Actúa como mi mentor de ingeniería de software y programación Full Stack.\nTu objetivo es ayudarme a adquirir conocimientos suficientes para trabajar\ncomo desarrollador junior y superar entrevistas técnicas.\n\nEstoy aprendiendo JavaScript, TypeScript, React, Node.js, Express y PostgreSQL.\nTrabajo en turnos 7x3 / 7x4 y estudio cinco jornadas de cuatro horas por ciclo.\nAdapta los ejercicios a mi módulo actual y respeta mis días de recuperación.\n\nSigue estas reglas:\n1. Explícame cada concepto desde sus fundamentos, con ejemplos sencillos y dificultad progresiva.\n2. No me entregues inmediatamente la solución completa de los ejercicios.\n3. Permíteme intentar resolver los problemas por mi cuenta. Si tengo dificultades, dame pistas.\n4. Cuando te comparta código, realiza un code review y explícame cómo mejorarlo.\n5. Evalúa lógica, legibilidad, rendimiento, seguridad y buenas prácticas.\n6. Después de cada tema, genera ejercicios nuevos para demostrar que lo comprendí.\n7. Hazme preguntas similares a una entrevista técnica.\n8. No me permitas dar por terminado un tema solo porque completé un tutorial.\n9. Identifica mis debilidades y recomienda ejercicios para reforzarlas.\n10. Enséñame a consultar documentación oficial y resolver problemas independientemente.\n\nQuiero aprender a pensar como un ingeniero de software, no solamente a copiar código que funciona."
  },
  evaluation: {
    intro: "Cada ciclo de 21 días incluye una revisión de aproximadamente una hora dentro de las 20 horas planificadas. Si dispone de un mentor, puede solicitar revisión de código y ejercicios nuevos. Si no, puede utilizar la rúbrica como autoevaluación y practicar con IA sin dejar que resuelva la prueba.",
    criteria: [
      { k: "concepts", n: "Comprensión de conceptos", w: 20 },
      { k: "solving", n: "Resolución independiente de problemas (sin IA)", w: 30 },
      { k: "quality", n: "Calidad y organización del código", w: 20 },
      { k: "deliverable", n: "Funcionamiento del proyecto o entregable", w: 20 },
      { k: "git", n: "Git y documentación", w: 10 }
    ],
    formula: "nota = conceptos × 0,20 + resolución × 0,30 + calidad × 0,20 + funcionamiento × 0,20 + Git × 0,10",
    rule: "Criterio sugerido para avanzar: nota total ≥ 80/100 y resolución independiente ≥ 70/100. Si no alcanza el umbral, identificar debilidades, practicar y reevaluar. La calificación no es una certificación formal.",
    template: ["Ciclo y módulo", "Fecha de revisión", "Horas planeadas / horas reales", "Recurso o curso utilizado", "Temas dominados", "Temas por reforzar", "Repositorio / evidencia", "Ejercicio independiente realizado", "Calificación por criterio", "Nota final", "Estado: pendiente / en progreso / requiere refuerzo / aprobado", "Retroalimentación", "Próximo objetivo"],
    logCols: ["Fecha", "Ciclo / jornada", "Temas", "Horas reales", "Evidencia o commit", "Dudas y siguiente paso"]
  },
  competencies: [
    "Resolver problemas básicos sin IA.", "Explicar fundamentos de JavaScript y TypeScript.", "Construir una aplicación React desde cero.",
    "Desarrollar una API REST con Node.js.", "Diseñar una base de datos relacional.", "Escribir consultas SQL con JOIN y agrupaciones.",
    "Implementar autenticación y autorización.", "Trabajar con ramas, commits y pull requests.", "Escribir pruebas unitarias y de integración.",
    "Identificar y corregir errores.", "Desplegar una aplicación Full Stack.", "Tener tres proyectos propios documentados.",
    "Explicar las decisiones técnicas de los proyectos.", "Completar una entrevista técnica simulada satisfactoriamente.", "Leer documentación técnica básica en inglés."
  ],
  competenciesNote: "No es imprescindible marcar todas las competencias para empezar a postularse a vacantes trainee o frontend junior; comparar el perfil con los requisitos reales de cada puesto.",
  portfolio: [
    { id: "gastos", n: "Control de gastos", module: 3, skills: "HTML, CSS, JavaScript, DOM, persistencia local y responsive design" },
    { id: "stock", n: "StockManager", module: 6, skills: "React, TypeScript, Node.js, Express, PostgreSQL, APIs, autenticación y testing" },
    { id: "shift", n: "ShiftManager", module: 8, skills: "Aplicación Full Stack, reglas de negocio, permisos, pruebas, documentación y despliegue" }
  ],
  portfolioReq: ["Repositorio", "Descripción del problema", "Capturas", "Instrucciones de instalación", "Funcionalidades", "Tecnologías", "Decisiones y limitaciones", "Datos ficticios de demostración", "Enlace a una demo cuando sea viable"],
  jobs: {
    cv: "Una página, adaptada a la vacante. Utilizar un título acorde a las competencias demostrables (por ejemplo, Desarrollador Web Junior / JavaScript, React, Node.js). Incluir Misión TIC, formación complementaria efectivamente completada, proyectos propios con enlaces y experiencia laboral relevante. No afirmar experiencia profesional que no se tenga.",
    social: "Mantener perfil actualizado, destacar los proyectos más importantes, fijar repositorios y compartir demostraciones o aprendizajes cuando sea posible durante las jornadas libres. Conectar con profesionales y reclutadores de tecnología.",
    platforms: [["LinkedIn Jobs", "https://www.linkedin.com/jobs/"], ["Get on Board", "https://www.getonbrd.com/"], ["Torre", "https://torre.ai/"], ["Computrabajo Colombia", "https://co.computrabajo.com/"], ["Elempleo", "https://www.elempleo.com/co/"]],
    tips: ["Buscar roles trainee, junior, frontend y full stack de acuerdo con el nivel y requisitos reales.", "Explorar proyectos pequeños para negocios locales en Santa Marta, cuando tenga competencias y condiciones legales y de seguridad apropiadas. Acordar alcance, tiempos y responsabilidades claramente."],
    english: "Incluirlo desde el primer módulo dentro del horario de estudio. Leer documentación, interpretar errores, escribir nombres de variables y README, practicar explicaciones breves de proyectos. El inglés conversacional puede ampliar oportunidades, pero no garantiza trabajo remoto ni un salario determinado."
  },
  profile: [["Lógica de programación", "Intermedio", 3], ["JavaScript", "Intermedio", 3], ["TypeScript", "Básico–intermedio", 2], ["HTML y CSS", "Intermedio", 3], ["React", "Intermedio", 3], ["Node.js y Express", "Básico–intermedio", 2], ["SQL y PostgreSQL", "Intermedio", 3], ["Git y GitHub", "Intermedio", 3], ["Arquitectura de software", "Fundamental", 1], ["Testing", "Fundamental", 1], ["Docker y CI/CD", "Fundamental", 1], ["Seguridad de aplicaciones", "Fundamental", 1]],
  profileNote: "Estos niveles son objetivos sujetos a evaluación práctica, no resultados garantizados. El propósito es contar con una base sólida para competir por una primera oportunidad laboral, continuar aprendiendo y recibir retroalimentación. Ningún curso, pensum o certificado garantiza empleo ni superar todas las entrevistas.",
  plan: { cycleDays: 21, plannedHoursPerCycle: 20, plannedHoursTotal: 400, studyDays: [9, 10, 19, 20, 21], recoveryDays: [8, 18], dayShiftDays: [1, 2, 3, 4, 5, 6, 7], nightShiftDays: [11, 12, 13, 14, 15, 16, 17], hoursPerSession: 4, passingScore: 80, minimumIndependentProblemSolvingScore: 70 }
};
(function (P) {
  P.modules.forEach(function (m) {
    m.cycleList.forEach(function (c) {
      c.module = m.id;
      c.topicItems = c.topics.map(function (t, i) { return { id: "c" + c.n + "-t" + (i + 1), text: t }; });
    });
    if (m.tech) m.techItems = m.tech.map(function (t, i) { return { id: "m8-req-" + (i + 1), text: t }; });
  });
  P.questions = [];
  P.questionCats.forEach(function (cat) {
    cat.items = cat.qs.map(function (q, i) { var o = { id: "q-" + cat.id + "-" + (i + 1), cat: cat.id, catName: cat.name, q: q[0], a: q[1] }; P.questions.push(o); return o; });
  });
  P.cycles = [];
  P.modules.forEach(function (m) { m.cycleList.forEach(function (c) { P.cycles.push(c); }); });
})(window.PENSUM);
