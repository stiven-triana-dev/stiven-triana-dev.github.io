export const contacto = {
  correo: 'stivenxtriana.dev@gmail.com',
  whatsapp: 'https://wa.me/573052770372?text=Hola%20Stiven%2C%20vi%20tu%20portafolio',
  linkedin: 'https://www.linkedin.com/in/stiven-triana-dev',
  github: 'https://github.com/stiven-triana-dev',
  cv: 'HV_Neider_Stiven_Triana_Neira.pdf',
}

export const clasesDePrueba = [
  'CalculadoraNotasTest',
  'CalificacionServiceTest',
  'CuentaAccesoServiceTest',
  'DemoInicializadorIntegracionTest',
  'DemoModoTest',
  'DocenteAutorizacionTest',
  'DocenteServiceTest',
  'DocumentacionApiTest',
  'EstudianteAutorizacionTest',
  'EstudianteServiceTest',
  'EvaluacionServiceTest',
  'GrupoServiceTest',
  'MatriculaIntegracionTest',
  'MatriculaServiceTest',
  'MiEspacioAutorizacionTest',
  'MiEspacioServiceTest',
  'ReporteAcademicoServiceTest',
  'SecurityConfigTest',
  'SesionSeguridadTest',
]

export const cifras = [
  { valor: '100', texto: 'pruebas automatizadas en UniGest, 0 fallos' },
  { valor: '6', texto: 'proyectos propios, cuatro publicados en línea' },
  { valor: '+2', texto: 'años en un semillero de investigación' },
  { valor: '2', texto: 'ponencias en encuentros de semilleros' },
]

export const proyectos = [
  {
    id: 'unigest',
    estado: 'En línea',
    nombre: 'UniGest',
    tipo: 'Sistema de gestión académica',
    problema:
      'Una universidad necesita manejar matrículas, grupos, evaluaciones y boletines sin que un estudiante vea lo que solo le corresponde a un docente o a la administración.',
    solucion:
      'Una aplicación web con tres espacios de trabajo —administración, docencia y estudiantes— donde cada rol solo accede a lo suyo.',
    decisiones: [
      'Control de acceso por roles con Spring Security, contraseñas cifradas con BCrypt y protección CSRF.',
      '100 pruebas automatizadas con JUnit, incluidas pruebas de autorización por rol, que corren en GitHub Actions contra PostgreSQL en cada cambio.',
      'Demo pública en Render con Docker: datos ficticios que se reinician al arrancar y cuentas de prueba por rol protegidas contra cambios.',
      'Esquema de base de datos versionado con migraciones Flyway, para que cualquier entorno quede igual.',
    ],
    stack: ['Java 21', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'PostgreSQL', 'Flyway', 'JUnit', 'GitHub Actions', 'Docker', 'Render'],
    imagenes: [
      { src: 'img/unigest-panel.png', alt: 'Panel de administración de UniGest con el menú de estudiantes, docentes, grupos y matrículas' },
      { src: 'img/unigest-portal-docente.png', alt: 'Portal docente de UniGest' },
      { src: 'img/unigest-boletin.png', alt: 'Boletín de calificaciones del estudiante en UniGest' },
    ],
    enlaces: [
      { texto: 'Probar la demo', url: 'https://unigest-d9zx.onrender.com', nota: 'Puede tardar cerca de un minuto en despertar' },
      { texto: 'Ver el código en GitHub', url: 'https://github.com/stiven-triana-dev/UniGest' },
    ],
  },
  {
    id: 'visagshop',
    estado: 'En línea',
    nombre: 'VisagShop',
    tipo: 'Tienda virtual de moda urbana',
    problema:
      'Proyecto integrador para una tienda de ropa urbana de Lebrija que vende por WhatsApp: el cliente necesitaba ver precios y tallas y armar su pedido, y la tienda necesitaba registrar y seguir esos pedidos.',
    solucion:
      'Una tienda en línea con 108 productos, buscador, carrito y cuentas de cliente. Cada pedido se guarda con un número (VS-1001) antes de enviarse por WhatsApp, y un panel permite administrar productos, cambiar el estado de los pedidos y exportarlos a Excel.',
    decisiones: [
      'Pasé la persistencia de archivos JSON a PostgreSQL con Sequelize (12 tablas relacionadas) y migré los datos que ya estaban en producción sin perder clientes, sesiones ni fotos.',
      'Validación con las mismas reglas en el servidor (express-validator) y en el navegador; el total del pedido se calcula siempre en el servidor con los precios de la base.',
      '38 pruebas automatizadas, incluidas pruebas contra PostgreSQL real de la migración, los scripts SQL y el CRUD, más Prettier y ESLint, que corren en GitHub Actions en cada cambio.',
      'Integré VisagAssist como chat dentro de la tienda: el servidor firma quién pregunta, así cada cliente solo puede consultar sus propios pedidos.',
    ],
    stack: ['Node.js', 'Express', 'EJS', 'PostgreSQL', 'Sequelize', 'express-validator', 'ESLint', 'GitHub Actions', 'Render'],
    imagenes: [
      { src: 'img/visagshop-home.png', alt: 'Página de inicio de VisagShop con el título Viste a tu manera, un jean y una gorra' },
    ],
    enlaces: [
      { texto: 'Abrir la tienda', url: 'https://visagshop.onrender.com', nota: 'Puede tardar unos segundos en despertar' },
      { texto: 'Ver el código en GitHub', url: 'https://github.com/stiven-triana-dev/VisagShop' },
    ],
  },
  {
    id: 'visagstock',
    estado: 'En línea',
    nombre: 'VisagStock',
    tipo: 'Inventario por talla para VisagShop',
    problema:
      'La tienda sabía qué productos y tallas vendía, pero no cuántas unidades quedaban de cada talla. Una prenda devuelta dañada podía volver a aparecer como disponible.',
    solucion:
      'Una aplicación en React y TypeScript con su propia API que usa la misma base de datos de la tienda. Lleva el stock de cada talla, registra ingresos, despachos, devoluciones, bajas y ajustes con su motivo, y avisa cuando algo se está agotando.',
    decisiones: [
      'Nunca vende de más: cada movimiento bloquea la fila en PostgreSQL (SELECT … FOR UPDATE); una prueba lanza ocho despachos a la vez con cinco unidades y solo pasan cinco.',
      'Una devolución pide el estado de la prenda: en buen estado vuelve a la venta y dañada solo queda registrada. La base de datos también lo exige con reglas CHECK.',
      'Cuenta de invitado para probarla sin contraseña: usa el mismo código real dentro de una transacción y al final hace ROLLBACK, así nada se guarda.',
      '45 pruebas (33 de la API contra PostgreSQL real y 12 de pantallas con Testing Library) en GitHub Actions; en el celular las tablas se convierten en tarjetas.',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'React Router', 'Node.js', 'Express', 'Zod', 'PostgreSQL', 'Vitest', 'GitHub Actions', 'Render'],
    imagenes: [
      { src: 'img/visagstock-resumen.png', alt: 'Resumen de VisagStock con productos, unidades en tienda, stock bajo, agotados y movimientos recientes' },
    ],
    enlaces: [
      { texto: 'Probar como invitado', url: 'https://visagstock.onrender.com', nota: 'Botón "Entrar como invitado"; puede tardar un minuto en despertar' },
      { texto: 'Ver el código en GitHub', url: 'https://github.com/stiven-triana-dev/VisagStock' },
    ],
  },
  {
    id: 'visagassist',
    estado: 'En línea',
    nombre: 'VisagAssist',
    tipo: 'Asistente con IA para VisagShop',
    problema:
      'Los clientes de la tienda preguntan por WhatsApp cosas que ya están en la base de datos: si hay una talla, qué cuesta una gorra o cómo va su pedido.',
    solucion:
      'Un chat dentro de la tienda que responde en español con los datos reales: un agente en Python (FastAPI) que usa la API de Claude o Gemini y solo puede consultar mediante 7 herramientas fijas de solo lectura.',
    decisiones: [
      'La IA nunca escribe SQL: elige una herramienta de una lista cerrada; la base se lee con un usuario de solo lectura que no ve cuentas ni sesiones.',
      'El servidor de la tienda firma quién pregunta (JWT), así un cliente solo ve sus pedidos aunque intente engañar al modelo; hay pruebas contra prompt injection.',
      '380 pruebas con pytest y evaluaciones del agente real con 42 casos (100 %); publicado con Docker en Render.',
    ],
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'API de Claude / Gemini', 'pytest', 'Docker', 'Render'],
    imagenes: [
      { src: 'img/visagassist-chat.png', alt: 'Chat de VisagAssist abierto en VisagShop respondiendo con gorras de 45.000 pesos y sus enlaces' },
    ],
    enlaces: [
      { texto: 'Probarlo en la tienda', url: 'https://visagshop.onrender.com', nota: 'Botón "Pregúntale a Visag", abajo a la derecha' },
      { texto: 'Ver el código en GitHub', url: 'https://github.com/stiven-triana-dev/VisagAssist' },
    ],
  },
  {
    id: 'visagdata',
    estado: 'En GitHub',
    nombre: 'VisagData',
    tipo: 'Análisis de ventas con datos',
    problema:
      'Una tienda necesita entender sus ventas: qué meses venden más, qué productos y ciudades dejan más ingresos y cuántos pedidos se cancelan. Los datos reales suelen venir desordenados.',
    solucion:
      'Un pipeline que toma un año de ventas de ejemplo (con el catálogo real de VisagShop), las limpia y organiza con dbt en un modelo estrella, y las muestra en un tablero de Power BI con filtros.',
    decisiones: [
      'Limpieza con dbt: ciudades y métodos de pago escritos de muchas formas se unifican con un diccionario, y una prueba avisa si aparece una forma nueva.',
      '40 pruebas de calidad de datos (claves, valores permitidos y cuadre de totales), 1 prueba unitaria y 9 con pytest, en GitHub Actions.',
      'Tablero en Power BI con medidas DAX: ventas, ticket promedio, % de cancelación, ventas por mes, categoría y ciudad, y top 10 de productos.',
    ],
    stack: ['SQL', 'dbt', 'DuckDB', 'Power BI', 'DAX', 'Python', 'pytest', 'GitHub Actions'],
    imagenes: [
      { src: 'img/visagdata-tablero.png', alt: 'Tablero de Power BI con ventas totales, ventas por mes, por categoría, por ciudad y top 10 de productos' },
    ],
    enlaces: [{ texto: 'Ver el proyecto en GitHub', url: 'https://github.com/stiven-triana-dev/VisagData' }],
  },
  {
    id: 'visagqa',
    estado: 'En GitHub',
    nombre: 'VisagQA',
    tipo: 'Pruebas automáticas de punta a punta',
    problema:
      'Cada proyecto tenía pruebas por dentro, pero nadie lo probaba desde afuera, como lo usa una persona: abrir la página, elegir una talla, pagar, iniciar sesión con cada rol. Y las APIs tampoco se probaban directamente.',
    solucion:
      'Un repositorio de QA que prueba mis aplicaciones en el navegador con Playwright y sus APIs con Postman, como lo haría un analista QA, sin tocar los datos reales de producción.',
    decisiones: [
      '45 pruebas de navegador con Playwright sobre VisagShop (catálogo, carrito, pedido, cuentas y panel), VisagStock y UniGest con sus tres roles.',
      '97 peticiones y 117 comprobaciones de API con Postman y Newman sobre las cuatro aplicaciones, con reportes en HTML.',
      'Encontraron 6 errores reales, por ejemplo un inicio de sesión que revelaba si un correo estaba registrado, y los corregí en cada proyecto.',
      'Todo corre solo en GitHub Actions: en cada cambio contra copias nuevas de la tienda y el inventario, y de lunes a viernes contra las aplicaciones publicadas, con los reportes guardados.',
    ],
    stack: ['Playwright', 'TypeScript', 'Postman', 'Newman', 'Pruebas E2E', 'Pruebas de API', 'GitHub Actions'],
    imagenes: [
      { src: 'img/visagqa-reporte.png', alt: 'Reporte de Playwright con las 45 pruebas pasando y ningún fallo' },
    ],
    enlaces: [{ texto: 'Ver el proyecto en GitHub', url: 'https://github.com/stiven-triana-dev/VisagQA' }],
  },
  {
    id: 'muelitas',
    estado: 'Investigación',
    nombre: 'Mundo Muelitas',
    tipo: 'Videojuego educativo del semillero GIBD-SI',
    problema:
      'Según el Estudio Nacional de Salud Bucal (ENSAB IV), cerca de un tercio de los niños de 1 a 5 años en Colombia ha tenido caries. El semillero propuso enseñar hábitos de higiene oral jugando.',
    solucion:
      'Un serious game tipo arcade en Unity para niños de 5 a 8 años. Mi parte, en un equipo de tres estudiantes: los sprites, las animaciones de movimiento de los personajes y el escenario del nivel 1.',
    decisiones: ['Desarrollo por iteraciones con la metodología SUM y presentación del proyecto como ponente en 2 encuentros de semilleros.'],
    stack: ['Unity', 'Inkscape', 'Blender', 'Metodología SUM'],
    imagenes: [],
    enlaces: [],
  },
]

export const principios = [
  {
    titulo: 'Prevenir antes que corregir',
    texto:
      'Fui salvavidas un año: el trabajo era ver el riesgo antes de que pasara algo. En el código hago lo mismo con pruebas automatizadas e integración continua.',
  },
  {
    titulo: 'Seguridad desde el diseño',
    texto:
      'Roles, contraseñas cifradas, protección CSRF y validación de entradas se piensan desde el principio, no al final.',
  },
  {
    titulo: 'IA con criterio',
    texto:
      'Uso IA para aprender, depurar y documentar más rápido. Reviso y entiendo cada línea que entra a mis proyectos.',
  },
]

export const trayectoria = [
  { fecha: 'Feb. 2024 – hoy', titulo: 'Ingeniería de Sistemas · UNISANGIL', texto: 'Sexto semestre. Grado previsto: diciembre de 2027.' },
  { fecha: 'May. 2024 – hoy', titulo: 'Semillero de investigación GIBD-SI', texto: 'Grupo HYDRA. Proyecto Mundo Muelitas y 2 ponencias en encuentros de semilleros.' },
  { fecha: 'Ene. 2025 – Ene. 2026', titulo: 'Salvavidas · Hotel Castillo Resort San Gil', texto: 'Supervisión de la seguridad de los usuarios, prevención de riesgos y respuesta ante emergencias.' },
  { fecha: 'Ene. 2026 – Nov. 2026', titulo: 'Mesero · MonteMalva y Hype Market', texto: 'Atención al cliente en alta demanda, coordinando pedidos con cocina y el resto del equipo.' },
]

export const habilidades = [
  { grupo: 'Lenguajes', items: ['Java', 'JavaScript', 'TypeScript', 'SQL', 'Python (básico)'] },
  { grupo: 'Backend', items: ['Spring Boot', 'Spring Security', 'Spring Data JPA', 'Node.js', 'Express', 'FastAPI', 'API REST'] },
  { grupo: 'Frontend', items: ['React', 'React Router', 'Vite', 'HTML', 'CSS', 'Diseño responsive'] },
  { grupo: 'Datos', items: ['PostgreSQL', 'Modelado relacional', 'Flyway', 'dbt', 'DuckDB', 'Power BI (DAX)', 'Modelo estrella'] },
  { grupo: 'Calidad', items: ['JUnit', 'Mockito', 'pytest', 'Vitest', 'Testing Library', 'Playwright', 'Postman', 'Newman', 'Pruebas automatizadas', 'GitHub Actions'] },
  { grupo: 'IA', items: ['API de Claude y Gemini', 'Agentes con herramientas', 'Evaluaciones de agentes'] },
  { grupo: 'Herramientas', items: ['Git', 'GitHub', 'Maven', 'VS Code', 'Render', 'Unity'] },
]
