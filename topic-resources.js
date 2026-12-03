// Recursos de estudio por tema. Clave = id del tema en pensum-data.js (c{ciclo}-t{n}).
// Prioridad: gratuito y en español; si no hay buena fuente en español, documentación oficial en inglés.
window.TOPIC_RESOURCES = (function () {
  var MDN = "https://developer.mozilla.org/es/docs/";
  var MDNEN = "https://developer.mozilla.org/en-US/docs/";
  var JSI = "https://es.javascript.info/";
  var GIT = "https://git-scm.com/book/es/v2/";
  var TS = "https://www.typescriptlang.org/docs/handbook/";
  var REACT = "https://es.react.dev/";
  var PG = "https://www.postgresql.org/docs/current/";
  var PGT = "https://www.postgresqltutorial.com/postgresql-tutorial/";
  var EXP = "https://expressjs.com/es/";
  var NODE = "https://nodejs.org/en/learn/";
  var OWASP = "https://cheatsheetseries.owasp.org/cheatsheets/";
  var r = function (n, u) { return { n: n, u: u }; };

  return {
    // Ciclo 1 · Herramientas, Git y diagnóstico
    "c1-t1": [r("CS50x · Semana 0", "https://cs50.harvard.edu/x/weeks/0/"), r("CS50x en español", "https://cs50xenespanol.github.io/")],
    "c1-t2": [r("MDN · ¿Qué es JavaScript?", MDN + "Learn_web_development/Core/Scripting/What_is_JavaScript"), r("Wikipedia · Compilador", "https://es.wikipedia.org/wiki/Compilador")],
    "c1-t3": [r("Wikipedia · Sistema operativo", "https://es.wikipedia.org/wiki/Sistema_operativo"), r("Wikipedia · Proceso (informática)", "https://es.wikipedia.org/wiki/Proceso_(inform%C3%A1tica)")],
    "c1-t4": [r("MDN · Curso acelerado de terminal (EN)", MDNEN + "Learn_web_development/Getting_started/Environment_setup/Command_line"), r("The Missing Semester · Shell", "https://missing.csail.mit.edu/2020/course-shell/")],
    "c1-t5": [r("VS Code · Docs en primeros pasos", "https://code.visualstudio.com/docs/getstarted/getting-started"), r("VS Code · Configuración", "https://code.visualstudio.com/docs/configure/settings")],
    "c1-t6": [r("Node.js · Descargar LTS", "https://nodejs.org/es/download"), r("npm · Acerca de npm", "https://docs.npmjs.com/about-npm")],
    "c1-t7": [r("Pro Git · Acerca del control de versiones", GIT + "Inicio---Sobre-el-Control-de-Versiones-Acerca-del-Control-de-Versiones"), r("GitHub Docs · Acerca de los repositorios", "https://docs.github.com/es/repositories/creating-and-managing-repositories/about-repositories")],
    "c1-t8": [r("Pro Git · Fundamentos de Git", GIT + "Fundamentos-de-Git-Obteniendo-un-repositorio-Git"), r("Learn Git Branching", "https://learngitbranching.js.org/?locale=es_AR")],
    "c1-t9": [r("Pro Git · Ramificaciones", GIT + "Ramificaciones-en-Git-Procedimientos-B%C3%A1sicos-para-Ramificar-y-Fusionar"), r("GitHub Docs · Pull requests", "https://docs.github.com/es/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests")],
    "c1-t10": [r("MDN · ¿Cómo funciona Internet?", MDN + "Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work"), r("MDN · Generalidades de HTTP", MDN + "Web/HTTP/Guides/Overview")],

    // Ciclo 2 · Programación básica
    "c2-t1": [r("Wikipedia · Algoritmo", "https://es.wikipedia.org/wiki/Algoritmo"), r("CS50x · Semana 0 (Scratch)", "https://cs50.harvard.edu/x/weeks/0/")],
    "c2-t2": [r("javascript.info · Variables", JSI + "variables"), r("MDN · let", MDN + "Web/JavaScript/Reference/Statements/let")],
    "c2-t3": [r("javascript.info · Tipos de datos", JSI + "types"), r("javascript.info · Operadores", JSI + "operators"), r("javascript.info · Comparaciones", JSI + "comparison")],
    "c2-t4": [r("javascript.info · Condicionales", JSI + "ifelse"), r("javascript.info · switch", JSI + "switch")],
    "c2-t5": [r("javascript.info · Bucles while y for", JSI + "while-for"), r("MDN · for...of", MDN + "Web/JavaScript/Reference/Statements/for...of")],
    "c2-t6": [r("javascript.info · Funciones", JSI + "function-basics"), r("MDN · Funciones", MDN + "Web/JavaScript/Guide/Functions")],
    "c2-t7": [r("MDN · Ámbito (scope)", MDN + "Glossary/Scope"), r("javascript.info · Ámbito y closure", JSI + "closure")],

    // Ciclo 3 · Programación intermedia
    "c3-t1": [r("javascript.info · Objetos", JSI + "object"), r("javascript.info · Arrays", JSI + "array")],
    "c3-t2": [r("javascript.info · Strings", JSI + "string"), r("javascript.info · Métodos de arrays", JSI + "array-methods")],
    "c3-t3": [r("javascript.info · Desestructuración", JSI + "destructuring-assignment"), r("javascript.info · Rest y spread", JSI + "rest-parameters-spread")],
    "c3-t4": [r("MDN · Array.prototype.map", MDN + "Web/JavaScript/Reference/Global_Objects/Array/map"), r("MDN · Array.prototype.reduce", MDN + "Web/JavaScript/Reference/Global_Objects/Array/reduce"), r("javascript.info · Métodos de arrays", JSI + "array-methods")],
    "c3-t5": [r("javascript.info · Referencias y copia de objetos", JSI + "object-copy"), r("MDN · Object.freeze", MDN + "Web/JavaScript/Reference/Global_Objects/Object/freeze")],
    "c3-t6": [r("MDN · Función callback", MDN + "Glossary/Callback_function"), r("Eloquent JavaScript · Higher-order functions", "https://eloquentjavascript.net/05_higher_order.html")],
    "c3-t7": [r("javascript.info · Clases", JSI + "class"), r("javascript.info · Herencia de clases", JSI + "class-inheritance"), r("Refactoring.Guru · Principios de diseño", "https://refactoring.guru/es/design-patterns/what-is-pattern")],
    "c3-t8": [r("javascript.info · try...catch", JSI + "try-catch"), r("Chrome DevTools · Depurar JavaScript", "https://developer.chrome.com/docs/devtools/javascript?hl=es-419")],

    // Ciclo 4 · Algoritmos y JavaScript avanzado
    "c4-t1": [r("javascript.info · El viejo var", JSI + "var"), r("javascript.info · Closure", JSI + "closure"), r("MDN · Hoisting", MDN + "Glossary/Hoisting")],
    "c4-t2": [r("javascript.info · Promesas", JSI + "promise-basics"), r("javascript.info · async/await", JSI + "async-await"), r("javascript.info · Event loop", JSI + "event-loop")],
    "c4-t3": [r("javascript.info · Módulos", JSI + "modules-intro"), r("MDN · Módulos JavaScript", MDN + "Web/JavaScript/Guide/Modules")],
    "c4-t4": [r("javascript.info · Recursión y pila", JSI + "recursion"), r("VisuAlgo · Recursión", "https://visualgo.net/en/recursion")],
    "c4-t5": [r("javascript.info · Map y Set", JSI + "map-set"), r("VisuAlgo · Pilas y colas", "https://visualgo.net/en/list")],
    "c4-t6": [r("VisuAlgo · Ordenamiento", "https://visualgo.net/en/sorting"), r("Khan Academy · Algoritmos", "https://es.khanacademy.org/computing/computer-science/algorithms")],
    "c4-t7": [r("Khan Academy · Notación O grande", "https://es.khanacademy.org/computing/computer-science/algorithms/asymptotic-notation/a/big-o-notation"), r("Big-O Cheat Sheet", "https://www.bigocheatsheet.com/")],
    "c4-t8": [r("Wikipedia · Búsqueda binaria", "https://es.wikipedia.org/wiki/B%C3%BAsqueda_binaria"), r("Khan Academy · Búsqueda binaria", "https://es.khanacademy.org/computing/computer-science/algorithms/binary-search/a/binary-search")],

    // Ciclo 5 · HTML y CSS
    "c5-t1": [r("MDN · Estructurar contenido con HTML", MDN + "Learn_web_development/Core/Structuring_content"), r("MDN · Formularios web", MDN + "Learn_web_development/Extensions/Forms"), r("MDN · Tablas HTML", MDN + "Learn_web_development/Core/Structuring_content/HTML_table_basics")],
    "c5-t2": [r("MDN · Accesibilidad", MDN + "Learn_web_development/Core/Accessibility"), r("web.dev · Aprende accesibilidad", "https://web.dev/learn/accessibility?hl=es")],
    "c5-t3": [r("MDN · Cascada, especificidad y herencia", MDN + "Learn_web_development/Core/Styling_basics/Handling_conflicts"), r("MDN · El modelo de caja", MDN + "Learn_web_development/Core/Styling_basics/Box_model")],
    "c5-t4": [r("MDN · Flexbox", MDN + "Learn_web_development/Core/CSS_layout/Flexbox"), r("MDN · Grid", MDN + "Learn_web_development/Core/CSS_layout/Grids"), r("Flexbox Froggy", "https://flexboxfroggy.com/#es"), r("Grid Garden", "https://cssgridgarden.com/#es")],
    "c5-t5": [r("MDN · Media queries", MDN + "Learn_web_development/Core/CSS_layout/Media_queries"), r("Chrome DevTools · Visión general", "https://developer.chrome.com/docs/devtools/overview?hl=es-419")],

    // Ciclo 6 · JavaScript en el navegador
    "c6-t1": [r("javascript.info · Documento (DOM)", JSI + "document"), r("MDN · Introducción al DOM", MDN + "Web/API/Document_Object_Model/Introduction")],
    "c6-t2": [r("javascript.info · Introducción a eventos", JSI + "introduction-browser-events"), r("MDN · Validación de formularios", MDN + "Learn_web_development/Extensions/Forms/Form_validation")],
    "c6-t3": [r("javascript.info · localStorage y sessionStorage", JSI + "localstorage"), r("MDN · Web Storage API", MDN + "Web/API/Web_Storage_API")],
    "c6-t4": [r("javascript.info · JSON", JSI + "json"), r("javascript.info · Fetch", JSI + "fetch"), r("MDN · Usar Fetch", MDN + "Web/API/Fetch_API/Using_Fetch")],
    "c6-t5": [r("javascript.info · Manejo de errores con promesas", JSI + "promise-error-handling"), r("MDN · Response.ok", MDN + "Web/API/Response/ok")],
    "c6-t6": [r("Vite · Guía", "https://es.vite.dev/guide/"), r("Vite · Por qué Vite", "https://es.vite.dev/guide/why")],

    // Ciclo 7 · TypeScript
    "c7-t1": [r("TS Handbook · Everyday Types", TS + "2/everyday-types.html"), r("TS Handbook · Basics", TS + "2/basic-types.html")],
    "c7-t2": [r("TS Handbook · Object Types", TS + "2/objects.html"), r("TS Handbook · More on Functions", TS + "2/functions.html")],
    "c7-t3": [r("TS Handbook · Union Types", TS + "2/everyday-types.html#union-types"), r("TS Handbook · Type Inference", TS + "type-inference.html")],
    "c7-t4": [r("TS Handbook · Generics", TS + "2/generics.html"), r("TS Handbook · Narrowing", TS + "2/narrowing.html")],
    "c7-t5": [r("TS Handbook · unknown y never", TS + "2/functions.html#unknown"), r("TS Handbook · any", TS + "2/everyday-types.html#any")],
    "c7-t6": [r("TS · Referencia de tsconfig", "https://www.typescriptlang.org/tsconfig/"), r("TS · strict", "https://www.typescriptlang.org/tsconfig/#strict")],

    // Ciclo 8 · React
    "c8-t1": [r("React · Tu primer componente", REACT + "learn/your-first-component"), r("React · JSX", REACT + "learn/writing-markup-with-jsx")],
    "c8-t2": [r("React · Props", REACT + "learn/passing-props-to-a-component"), r("React · Estado", REACT + "learn/state-a-components-memory"), r("React · Renderizado condicional", REACT + "learn/conditional-rendering")],
    "c8-t3": [r("React · Renderizado de listas", REACT + "learn/rendering-lists")],
    "c8-t4": [r("React · Renderizado y confirmación", REACT + "learn/render-and-commit"), r("React · Mantener componentes puros", REACT + "learn/keeping-components-pure")],
    "c8-t5": [r("React · useState", REACT + "reference/react/useState"), r("React · useEffect", REACT + "reference/react/useEffect"), r("React · useRef", REACT + "reference/react/useRef")],
    "c8-t6": [r("React · Reaccionar a la entrada con estado", REACT + "learn/reacting-to-input-with-state"), r("React · Compartir estado entre componentes", REACT + "learn/sharing-state-between-components")],
    "c8-t7": [r("React Router · Docs", "https://reactrouter.com/home"), r("React Router · Tutorial", "https://reactrouter.com/tutorials/quickstart")],

    // Ciclo 9 · React intermedio
    "c9-t1": [r("React · Pasar datos con contexto", REACT + "learn/passing-data-deeply-with-context"), r("React · Hooks personalizados", REACT + "learn/reusing-logic-with-custom-hooks")],
    "c9-t2": [r("React · Obtener datos con efectos", REACT + "reference/react/useEffect#fetching-data-with-effects"), r("javascript.info · Fetch", JSI + "fetch")],
    "c9-t3": [r("TanStack Query · Overview", "https://tanstack.com/query/latest/docs/framework/react/overview"), r("TanStack Query · Quick Start", "https://tanstack.com/query/latest/docs/framework/react/quick-start")],
    "c9-t4": [r("React · Reaccionar a la entrada con estado", REACT + "learn/reacting-to-input-with-state"), r("React · Suspense", REACT + "reference/react/Suspense")],
    "c9-t5": [r("React Hook Form · Primeros pasos", "https://react-hook-form.com/get-started"), r("Zod · Docs", "https://zod.dev/")],
    "c9-t6": [r("React · Pensar en React", REACT + "learn/thinking-in-react"), r("Bulletproof React", "https://github.com/alan2207/bulletproof-react")],
    "c9-t7": [r("Testing Library · React", "https://testing-library.com/docs/react-testing-library/intro/"), r("Vitest · Primeros pasos", "https://vitest.dev/guide/"), r("React · memo", REACT + "reference/react/memo")],

    // Ciclo 10 · Fundamentos de bases de datos
    "c10-t1": [r("Wikipedia · Base de datos relacional", "https://es.wikipedia.org/wiki/Base_de_datos_relacional"), r("Wikipedia · NoSQL", "https://es.wikipedia.org/wiki/NoSQL")],
    "c10-t2": [r("PostgreSQL · Tipos de datos", PG + "datatype.html"), r("PostgreSQL Tutorial · CREATE TABLE", PGT + "postgresql-create-table/")],
    "c10-t3": [r("PostgreSQL Tutorial · Primary key", PGT + "postgresql-primary-key/"), r("PostgreSQL Tutorial · Foreign key", PGT + "postgresql-foreign-key/")],
    "c10-t4": [r("Wikipedia · Modelo entidad-relación", "https://es.wikipedia.org/wiki/Modelo_entidad-relaci%C3%B3n"), r("Prisma · Relaciones", "https://www.prisma.io/docs/orm/prisma-schema/data-model/relations")],
    "c10-t5": [r("Wikipedia · Normalización de bases de datos", "https://es.wikipedia.org/wiki/Normalizaci%C3%B3n_de_bases_de_datos"), r("drawDB · Editor de diagramas ER", "https://www.drawdb.app/")],
    "c10-t6": [r("PostgreSQL · Constraints", PG + "ddl-constraints.html"), r("PostgreSQL Tutorial · CHECK", PGT + "postgresql-check-constraint/")],
    "c10-t7": [r("PostgreSQL · Descargas", "https://www.postgresql.org/download/"), r("DBeaver · Descarga", "https://dbeaver.io/download/")],
    "c10-t8": [r("PostgreSQL · Tutorial oficial", PG + "tutorial-sql.html"), r("SQLBolt", "https://sqlbolt.com/")],

    // Ciclo 11 · Consultas SQL
    "c11-t1": [r("PostgreSQL Tutorial · SELECT", PGT + "postgresql-select/"), r("PostgreSQL Tutorial · WHERE", PGT + "postgresql-where/"), r("PostgreSQL Tutorial · ORDER BY", PGT + "postgresql-order-by/")],
    "c11-t2": [r("PostgreSQL Tutorial · INSERT", PGT + "postgresql-insert/"), r("PostgreSQL Tutorial · UPDATE", PGT + "postgresql-update/"), r("PostgreSQL Tutorial · DELETE", PGT + "postgresql-delete/")],
    "c11-t3": [r("PostgreSQL Tutorial · GROUP BY", PGT + "postgresql-group-by/"), r("PostgreSQL Tutorial · HAVING", PGT + "postgresql-having/")],
    "c11-t4": [r("PostgreSQL · Funciones de agregado", PG + "functions-aggregate.html"), r("SQLBolt · Agregados", "https://sqlbolt.com/lesson/select_queries_with_aggregates")],
    "c11-t5": [r("PostgreSQL Tutorial · Joins", PGT + "postgresql-joins/"), r("SQLBolt · Multi-table joins", "https://sqlbolt.com/lesson/select_queries_with_joins")],
    "c11-t6": [r("PostgreSQL Tutorial · Subquery", PGT + "postgresql-subquery/"), r("PostgreSQL Tutorial · CTE", PGT + "postgresql-cte/")],
    "c11-t7": [r("PostgreSQL · Índices", PG + "indexes-intro.html"), r("Use The Index, Luke (español)", "https://use-the-index-luke.com/es")],
    "c11-t8": [r("PostgreSQL · Transacciones", PG + "tutorial-transactions.html"), r("Wikipedia · ACID", "https://es.wikipedia.org/wiki/ACID")],
    "c11-t9": [r("PostgreSQL · Usar EXPLAIN", PG + "using-explain.html"), r("PostgreSQL Tutorial · EXPLAIN", PGT + "postgresql-explain/")],

    // Ciclo 12 · Node.js y Express
    "c12-t1": [r("Node.js · Introducción", NODE + "getting-started/introduction-to-nodejs"), r("Node.js · El event loop", NODE + "asynchronous-work/event-loop-timers-and-nexttick")],
    "c12-t2": [r("npm · package.json", "https://docs.npmjs.com/cli/configuring-npm/package-json"), r("npm · Dependencias de desarrollo", "https://docs.npmjs.com/specifying-dependencies-and-devdependencies-in-a-package-json-file")],
    "c12-t3": [r("Node.js · Variables de entorno", NODE + "command-line/how-to-read-environment-variables-from-nodejs"), r("The Twelve-Factor App · Configuración", "https://12factor.net/es/config")],
    "c12-t4": [r("MDN · Introducción al lado servidor", MDN + "Learn_web_development/Extensions/Server-side/First_steps/Introduction"), r("MDN · Cliente-servidor", MDN + "Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview")],
    "c12-t5": [r("MDN · Métodos HTTP", MDN + "Web/HTTP/Reference/Methods"), r("Wikipedia · REST", "https://es.wikipedia.org/wiki/Transferencia_de_Estado_Representacional")],
    "c12-t6": [r("MDN · Códigos de estado HTTP", MDN + "Web/HTTP/Reference/Status"), r("HTTP Cats", "https://http.cat/")],
    "c12-t7": [r("Express · Enrutamiento", EXP + "guide/routing.html"), r("Express · req.query", "https://expressjs.com/en/5x/api.html#req.query")],
    "c12-t8": [r("Express · Uso de middleware", EXP + "guide/using-middleware.html"), r("Express · Escribir middleware", EXP + "guide/writing-middleware.html")],

    // Ciclo 13 · Arquitectura y persistencia
    "c13-t1": [r("Wikipedia · Separación de intereses", "https://es.wikipedia.org/wiki/Separaci%C3%B3n_de_intereses"), r("Martin Fowler · Presentation Domain Data Layering", "https://martinfowler.com/bliki/PresentationDomainDataLayering.html")],
    "c13-t2": [r("Martin Fowler · Repository", "https://martinfowler.com/eaaCatalog/repository.html"), r("Martin Fowler · Service Layer", "https://martinfowler.com/eaaCatalog/serviceLayer.html")],
    "c13-t3": [r("Wikipedia · Inyección de dependencias", "https://es.wikipedia.org/wiki/Inyecci%C3%B3n_de_dependencias"), r("Martin Fowler · Inversion of Control", "https://martinfowler.com/articles/injection.html")],
    "c13-t4": [r("Wikipedia · SOLID", "https://es.wikipedia.org/wiki/SOLID"), r("Wikipedia · No te repitas (DRY)", "https://es.wikipedia.org/wiki/No_te_repitas"), r("Wikipedia · KISS", "https://es.wikipedia.org/wiki/Principio_KISS")],
    "c13-t5": [r("node-postgres · Docs", "https://node-postgres.com/"), r("node-postgres · Queries parametrizadas", "https://node-postgres.com/features/queries")],
    "c13-t6": [r("Prisma · Quickstart", "https://www.prisma.io/docs/getting-started/quickstart-sqlite"), r("Prisma · Migrate", "https://www.prisma.io/docs/orm/prisma-migrate/getting-started")],
    "c13-t7": [r("Express · Manejo de errores", EXP + "guide/error-handling.html"), r("Zod · Docs", "https://zod.dev/")],
    "c13-t8": [r("PostgreSQL Tutorial · LIMIT", PGT + "postgresql-limit/"), r("Prisma · Paginación", "https://www.prisma.io/docs/orm/prisma-client/queries/pagination")],

    // Ciclo 14 · Autenticación y seguridad
    "c14-t1": [r("OWASP · Authentication", OWASP + "Authentication_Cheat_Sheet.html"), r("OWASP · Authorization", OWASP + "Authorization_Cheat_Sheet.html")],
    "c14-t2": [r("OWASP · Password Storage", OWASP + "Password_Storage_Cheat_Sheet.html"), r("node.bcrypt.js", "https://github.com/kelektiv/node.bcrypt.js")],
    "c14-t3": [r("MDN · Cookies HTTP", MDN + "Web/HTTP/Guides/Cookies"), r("jwt.io · Introducción a JWT", "https://jwt.io/introduction"), r("OWASP · Session Management", OWASP + "Session_Management_Cheat_Sheet.html")],
    "c14-t4": [r("OWASP · Authorization", OWASP + "Authorization_Cheat_Sheet.html"), r("Wikipedia · RBAC", "https://es.wikipedia.org/wiki/Control_de_acceso_basado_en_roles")],
    "c14-t5": [r("MDN · CORS", MDN + "Web/HTTP/Guides/CORS"), r("OWASP · CSRF Prevention", OWASP + "Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html")],
    "c14-t6": [r("OWASP · SQL Injection Prevention", OWASP + "SQL_Injection_Prevention_Cheat_Sheet.html"), r("OWASP · XSS Prevention", OWASP + "Cross_Site_Scripting_Prevention_Cheat_Sheet.html")],
    "c14-t7": [r("OWASP · Secrets Management", OWASP + "Secrets_Management_Cheat_Sheet.html"), r("The Twelve-Factor App · Configuración", "https://12factor.net/es/config")],
    "c14-t8": [r("Swagger · Especificación OpenAPI", "https://swagger.io/specification/"), r("Postman · Docs", "https://learning.postman.com/docs/introduction/overview/")],

    // Ciclo 15 · Calidad y pruebas
    "c15-t1": [r("Clean Code JavaScript (español)", "https://github.com/devictoribero/clean-code-javascript"), r("Refactoring.Guru · Code smells", "https://refactoring.guru/es/refactoring/smells")],
    "c15-t2": [r("Refactoring.Guru · Refactorización", "https://refactoring.guru/es/refactoring"), r("Google · Guía de code review", "https://google.github.io/eng-practices/review/")],
    "c15-t3": [r("ESLint · Getting Started", "https://eslint.org/docs/latest/use/getting-started"), r("Prettier · Docs", "https://prettier.io/docs/")],
    "c15-t4": [r("Vitest · Guía", "https://vitest.dev/guide/"), r("Martin Fowler · Practical Test Pyramid", "https://martinfowler.com/articles/practical-test-pyramid.html"), r("Supertest", "https://github.com/ladjs/supertest")],
    "c15-t5": [r("Playwright · Introducción", "https://playwright.dev/docs/intro"), r("Cypress · Docs", "https://docs.cypress.io/app/get-started/why-cypress")],
    "c15-t6": [r("Vitest · Mocking", "https://vitest.dev/guide/mocking"), r("Martin Fowler · Mocks Aren't Stubs", "https://martinfowler.com/articles/mocksArentStubs.html")],
    "c15-t7": [r("Martin Fowler · Test Driven Development", "https://martinfowler.com/bliki/TestDrivenDevelopment.html"), r("Wikipedia · TDD", "https://es.wikipedia.org/wiki/Desarrollo_guiado_por_pruebas")],
    "c15-t8": [r("Chrome DevTools · Breakpoints", "https://developer.chrome.com/docs/devtools/javascript/breakpoints?hl=es-419"), r("VS Code · Debugging", "https://code.visualstudio.com/docs/debugtest/debugging"), r("MDN · console", MDN + "Web/API/console")],

    // Ciclo 16 · DevOps y trabajo en equipo
    "c16-t1": [r("Guía de Scrum (español)", "https://scrumguides.org/scrum-guide.html"), r("Atlassian · Kanban", "https://www.atlassian.com/es/agile/kanban")],
    "c16-t2": [r("Atlassian · Historias de usuario", "https://www.atlassian.com/es/agile/project-management/user-stories"), r("Wikipedia · Historia de usuario", "https://es.wikipedia.org/wiki/Historias_de_usuario")],
    "c16-t3": [r("Atlassian · Estimación", "https://www.atlassian.com/es/agile/project-management/estimation"), r("GitHub Docs · Issues", "https://docs.github.com/es/issues/tracking-your-work-with-issues/about-issues")],
    "c16-t4": [r("GitHub Docs · Revisar pull requests", "https://docs.github.com/es/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews"), r("Google · Guía de code review", "https://google.github.io/eng-practices/review/")],
    "c16-t5": [r("Docker · Get started", "https://docs.docker.com/get-started/"), r("Docker · Compose", "https://docs.docker.com/compose/")],
    "c16-t6": [r("The Twelve-Factor App (español)", "https://12factor.net/es/"), r("Twelve-Factor · Paridad dev/prod", "https://12factor.net/es/dev-prod-parity")],
    "c16-t7": [r("GitHub Docs · GitHub Actions", "https://docs.github.com/es/actions/get-started/quickstart"), r("Martin Fowler · Continuous Integration", "https://martinfowler.com/articles/continuousIntegration.html")],
    "c16-t8": [r("Render · Docs", "https://render.com/docs"), r("GitHub Pages · Docs", "https://docs.github.com/es/pages")],

    // Ciclo 17 · ShiftManager: primera fase
    "c17-t1": [r("Atlassian · Criterios de aceptación", "https://www.atlassian.com/es/work-management/project-management/acceptance-criteria"), r("Atlassian · Historias de usuario", "https://www.atlassian.com/es/agile/project-management/user-stories")],
    "c17-t2": [r("drawDB · Editor de diagramas ER", "https://www.drawdb.app/"), r("dbdiagram.io", "https://dbdiagram.io/")],
    "c17-t3": [r("GitHub Docs · Buenas prácticas de repositorios", "https://docs.github.com/es/repositories/creating-and-managing-repositories/best-practices-for-repositories"), r("Make a README", "https://www.makeareadme.com/")],
    "c17-t4": [r("Refactoring UI · Recursos", "https://www.refactoringui.com/"), r("web.dev · Aprende diseño responsive", "https://web.dev/learn/design?hl=es")],
    "c17-t5": [r("Prisma · Modelos de datos", "https://www.prisma.io/docs/orm/prisma-schema/data-model/models"), r("Express · Enrutamiento", EXP + "guide/routing.html")],
    "c17-t6": [r("React · Pensar en React", REACT + "learn/thinking-in-react"), r("Martin Fowler · Repository", "https://martinfowler.com/eaaCatalog/repository.html")],

    // Ciclo 18 · ShiftManager: segunda fase
    "c18-t1": [r("Wikipedia · Máquina de estados finitos", "https://es.wikipedia.org/wiki/M%C3%A1quina_de_estados_finitos"), r("Prisma · Transacciones", "https://www.prisma.io/docs/orm/prisma-client/queries/transactions")],
    "c18-t2": [r("OWASP · Authorization", OWASP + "Authorization_Cheat_Sheet.html"), r("OWASP Top 10", "https://owasp.org/Top10/es/")],
    "c18-t3": [r("Martin Fowler · Practical Test Pyramid", "https://martinfowler.com/articles/practical-test-pyramid.html"), r("Playwright · Introducción", "https://playwright.dev/docs/intro")],
    "c18-t4": [r("Chrome DevTools · Depurar JavaScript", "https://developer.chrome.com/docs/devtools/javascript?hl=es-419"), r("Node.js · Debugging", NODE + "getting-started/debugging")],
    "c18-t5": [r("Make a README", "https://www.makeareadme.com/"), r("Swagger · Especificación OpenAPI", "https://swagger.io/specification/")],
    "c18-t6": [r("Render · Docs", "https://render.com/docs"), r("Vercel · Docs", "https://vercel.com/docs")],
    "c18-t7": [r("Loom · Grabar demos", "https://www.loom.com/"), r("GitHub Docs · Perfil", "https://docs.github.com/es/account-and-profile/setting-up-and-managing-your-github-profile/customizing-your-profile/about-your-profile")],

    // Ciclo 19 · Entrevistas y ejercicios
    "c19-t1": [r("javascript.info (índice)", JSI), r("TS Handbook", TS + "intro.html")],
    "c19-t2": [r("NeetCode · Roadmap", "https://neetcode.io/roadmap"), r("Exercism · JavaScript", "https://exercism.org/tracks/javascript"), r("Codewars", "https://www.codewars.com/")],
    "c19-t3": [r("SQLBolt", "https://sqlbolt.com/"), r("PostgreSQL Exercises", "https://pgexercises.com/"), r("HackerRank · SQL", "https://www.hackerrank.com/domains/sql")],
    "c19-t4": [r("React · Aprende", REACT + "learn"), r("roadmap.sh · Full Stack", "https://roadmap.sh/full-stack")],
    "c19-t5": [r("Pramp · Entrevistas simuladas", "https://www.pramp.com/"), r("Tech Interview Handbook", "https://www.techinterviewhandbook.org/")],

    // Ciclo 20 · Refuerzo y preparación laboral
    "c20-t1": [r("roadmap.sh · Full Stack", "https://roadmap.sh/full-stack"), r("freeCodeCamp en español", "https://www.freecodecamp.org/espanol/learn/")],
    "c20-t2": [r("Chrome DevTools · Depurar JavaScript", "https://developer.chrome.com/docs/devtools/javascript?hl=es-419"), r("Architecture Decision Records", "https://adr.github.io/")],
    "c20-t3": [r("Frontend Mentor · Retos", "https://www.frontendmentor.io/challenges"), r("roadmap.sh · Proyectos", "https://roadmap.sh/projects")],
    "c20-t4": [r("Tech Interview Handbook · Behavioral", "https://www.techinterviewhandbook.org/behavioral-interview/"), r("Pramp · Entrevistas simuladas", "https://www.pramp.com/")],
    "c20-t5": [r("Tech Interview Handbook · CV", "https://www.techinterviewhandbook.org/resume/"), r("GitHub Docs · Perfil README", "https://docs.github.com/es/account-and-profile/setting-up-and-managing-your-github-profile/customizing-your-profile/managing-your-profile-readme")]
  };
})();
