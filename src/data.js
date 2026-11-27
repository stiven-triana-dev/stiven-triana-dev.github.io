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
  { valor: '101', texto: 'pruebas automatizadas en UniGest, 0 fallos' },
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
      'Que cada rol vea solo lo suyo: un estudiante nunca debe llegar a los datos de un docente o de la administración.',
    decisiones: [
      { titulo: 'Permisos en el servidor con Spring Security', porque: 'esconder un botón en la pantalla no protege nada.' },
      { titulo: 'Pruebas de autorización por rol en cada cambio', porque: 'un error de permisos no se nota hasta que alguien lo aprovecha.' },
      { titulo: 'Demo con datos ficticios que se reinician', porque: 'así cualquiera la prueba con su rol sin dañar nada.' },
    ],
    resultados: [
      { valor: '101', texto: 'pruebas automatizadas, 0 fallos' },
      { valor: '3', texto: 'roles, cada uno con su espacio' },
      { valor: '403', texto: 'al pedir el boletín de otro estudiante' },
    ],
    stack: ['Java 21', 'Spring Boot', 'Spring Security', 'PostgreSQL', 'Flyway', 'JUnit', 'GitHub Actions', 'Docker'],
    imagenes: [
      { src: 'img/unigest-panel.png', alt: 'Panel de administración de UniGest con el menú de estudiantes, docentes, grupos y matrículas' },
    ],
    enlaces: [
      { texto: 'Probar la demo', url: 'https://unigest-d9zx.onrender.com', nota: 'Puede tardar cerca de un minuto en despertar' },
      { texto: 'Ver el código', url: 'https://github.com/stiven-triana-dev/UniGest' },
    ],
  },
  {
    id: 'visagshop',
    estado: 'En línea',
    nombre: 'VisagShop',
    tipo: 'Tienda virtual de moda urbana',
    problema:
      'La tienda vendía solo por WhatsApp: el cliente no veía precios ni tallas, y la tienda no tenía dónde registrar y seguir cada pedido.',
    decisiones: [
      { titulo: 'El total se calcula en el servidor', porque: 'un precio que viene del navegador se puede cambiar.' },
      { titulo: 'De archivos JSON a PostgreSQL, con migración automática', porque: 'Render borraba los archivos al reiniciar; pasé los datos de producción sin perder clientes, sesiones ni fotos.' },
      { titulo: 'El mismo mensaje exista o no el correo', porque: 'dos mensajes distintos dejaban averiguar quién tiene cuenta.' },
    ],
    resultados: [
      { valor: '108', texto: 'productos con precio y foto' },
      { valor: 'VS-1001', texto: 'cada pedido queda con su número' },
      { valor: '40', texto: 'pruebas automatizadas' },
    ],
    stack: ['Node.js', 'Express', 'EJS', 'PostgreSQL', 'Sequelize', 'GitHub Actions', 'Render'],
    imagenes: [
      { src: 'img/visagshop-home.png', alt: 'Página de inicio de VisagShop con el título Viste a tu manera, un jean y una gorra' },
    ],
    enlaces: [
      { texto: 'Abrir la tienda', url: 'https://visagshop.onrender.com', nota: 'Puede tardar unos segundos en despertar' },
      { texto: 'Ver el código', url: 'https://github.com/stiven-triana-dev/VisagShop' },
    ],
  },
  {
    id: 'visagstock',
    estado: 'En línea',
    nombre: 'VisagStock',
    tipo: 'Inventario por talla para VisagShop',
    problema:
      'La tienda no sabía cuántas unidades quedaban de cada talla, y una prenda devuelta dañada podía volver a venderse.',
    decisiones: [
      { titulo: 'Bloqueo de fila en PostgreSQL (SELECT … FOR UPDATE)', porque: 'dos ventas al mismo tiempo no pueden llevarse la última unidad.' },
      { titulo: 'La devolución pide el estado de la prenda', porque: 'una prenda dañada no debe volver a la venta; la base también lo exige con reglas CHECK.' },
      { titulo: 'Cuenta de invitado que deshace todo (ROLLBACK)', porque: 'así se prueba el código real sin guardar nada.' },
    ],
    resultados: [
      { valor: '8 → 5', texto: 'despachos a la vez con 5 unidades: pasan exactamente 5' },
      { valor: '45', texto: 'pruebas de API y de pantallas' },
      { valor: '5', texto: 'tipos de movimiento con su motivo' },
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'Zod', 'PostgreSQL', 'Vitest', 'GitHub Actions'],
    imagenes: [
      { src: 'img/visagstock-resumen.png', alt: 'Resumen de VisagStock con productos, unidades en tienda, stock bajo, agotados y movimientos recientes' },
    ],
    enlaces: [
      { texto: 'Probar como invitado', url: 'https://visagstock.onrender.com', nota: 'Botón "Entrar como invitado"; puede tardar un minuto en despertar' },
      { texto: 'Ver el código', url: 'https://github.com/stiven-triana-dev/VisagStock' },
    ],
  },
  {
    id: 'visagassist',
    estado: 'En línea',
    nombre: 'VisagAssist',
    tipo: 'Asistente con IA para VisagShop',
    problema:
      'Los clientes preguntan por WhatsApp cosas que ya están en la base de datos: si hay una talla, qué cuesta algo o cómo va su pedido.',
    decisiones: [
      { titulo: 'La IA no escribe SQL: elige entre herramientas fijas de solo lectura', porque: 'un modelo puede equivocarse o ser engañado.' },
      { titulo: 'El servidor de la tienda firma quién pregunta (JWT)', porque: 'así un cliente solo ve sus pedidos aunque intente engañar al modelo.' },
      { titulo: 'Evaluaciones con el agente real', porque: 'las pruebas normales no dicen si la respuesta es correcta.' },
    ],
    resultados: [
      { valor: '42/42', texto: 'evaluaciones del agente aprobadas' },
      { valor: '380', texto: 'pruebas con pytest' },
      { valor: '7', texto: 'herramientas de solo lectura' },
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'API de Claude / Gemini', 'pytest', 'Docker'],
    imagenes: [
      { src: 'img/visagassist-chat.png', alt: 'Chat de VisagAssist abierto en VisagShop respondiendo con gorras de 45.000 pesos y sus enlaces' },
    ],
    enlaces: [
      { texto: 'Probarlo en la tienda', url: 'https://visagshop.onrender.com', nota: 'Botón "Pregúntale a Visag", abajo a la derecha' },
      { texto: 'Ver el código', url: 'https://github.com/stiven-triana-dev/VisagAssist' },
    ],
  },
  {
    id: 'visagdata',
    estado: 'En GitHub',
    nombre: 'VisagData',
    tipo: 'Análisis de ventas con datos',
    problema:
      'Los datos de ventas llegan desordenados, con ciudades y métodos de pago escritos de muchas formas, y así no se puede saber qué vende más.',
    decisiones: [
      { titulo: 'dbt con un modelo estrella', porque: 'separa la limpieza del análisis y cada paso se puede probar.' },
      { titulo: 'Un diccionario de valores con una prueba que avisa formas nuevas', porque: 'un dato mal escrito cambia los totales sin que nadie lo note.' },
      { titulo: 'Tablero en Power BI con medidas DAX', porque: 'responde de un vistazo qué mes, categoría y ciudad venden más.' },
    ],
    resultados: [
      { valor: '40', texto: 'pruebas de calidad de datos' },
      { valor: '1 año', texto: 'de ventas de ejemplo con el catálogo real' },
      { valor: 'Top 10', texto: 'productos, ventas por mes y por ciudad' },
    ],
    stack: ['SQL', 'dbt', 'DuckDB', 'Power BI', 'DAX', 'Python', 'GitHub Actions'],
    imagenes: [
      { src: 'img/visagdata-tablero.png', alt: 'Tablero de Power BI con ventas totales, ventas por mes, por categoría, por ciudad y top 10 de productos' },
    ],
    enlaces: [{ texto: 'Ver el proyecto', url: 'https://github.com/stiven-triana-dev/VisagData' }],
  },
  {
    id: 'visagqa',
    estado: 'En GitHub',
    nombre: 'VisagQA',
    tipo: 'Pruebas automáticas de punta a punta',
    problema:
      'Mis aplicaciones tenían pruebas por dentro, pero nadie las probaba desde afuera, como las usa una persona.',
    decisiones: [
      { titulo: 'Escribir datos solo en copias locales', porque: 'un pedido de prueba en la tienda real parece un pedido real.' },
      { titulo: 'Probar también la API con Postman', porque: 'llega donde la pantalla no deja, como mandar un precio falso o pedir datos de otro usuario.' },
      { titulo: 'GitHub Actions en cada cambio y de lunes a viernes', porque: 'una prueba que nadie corre no protege nada.' },
    ],
    resultados: [
      { valor: '6', texto: 'errores reales encontrados y corregidos' },
      { valor: '45', texto: 'pruebas de navegador con Playwright' },
      { valor: '117', texto: 'comprobaciones de API con Newman' },
    ],
    stack: ['Playwright', 'TypeScript', 'Postman', 'Newman', 'GitHub Actions'],
    imagenes: [
      { src: 'img/visagqa-reporte.png', alt: 'Reporte de Playwright con las 45 pruebas pasando y ningún fallo' },
    ],
    enlaces: [{ texto: 'Ver el proyecto', url: 'https://github.com/stiven-triana-dev/VisagQA' }],
  },
  {
    id: 'muelitas',
    estado: 'Investigación',
    nombre: 'Mundo Muelitas',
    tipo: 'Videojuego educativo del semillero GIBD-SI',
    problema:
      'Cerca de un tercio de los niños de 1 a 5 años en Colombia ha tenido caries (ENSAB IV). El semillero propuso enseñar higiene oral jugando.',
    decisiones: [
      { titulo: 'Un serious game tipo arcade en Unity', porque: 'a los niños de 5 a 8 años se les enseña mejor jugando.' },
      { titulo: 'Iteraciones con la metodología SUM', porque: 'está pensada para equipos pequeños que hacen videojuegos.' },
      { titulo: 'Mi parte: sprites, animaciones y el escenario del nivel 1', porque: 'el equipo era de tres estudiantes y nos repartimos el juego.' },
    ],
    resultados: [
      { valor: '2', texto: 'ponencias en encuentros de semilleros' },
      { valor: '3', texto: 'estudiantes en el equipo' },
    ],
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
