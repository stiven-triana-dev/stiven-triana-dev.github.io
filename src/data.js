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
  'GrupoAutorizacionTest',
  'GrupoServiceTest',
  'ListadosIntegracionTest',
  'MatriculaIntegracionTest',
  'MatriculaServiceTest',
  'MiEspacioAutorizacionTest',
  'MiEspacioServiceTest',
  'ReporteAcademicoServiceTest',
  'SecurityConfigTest',
  'SesionSeguridadTest',
  'CalculadoraNotasReglasTest',
  'CalificacionServiceReglasTest',
  'GrupoServiceReglasTest',
  'ReporteAcademicoReglasTest',
  'EvaluacionServiceReglasTest',
  'AdministradorInicializadorTest',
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
      { valor: '238', texto: 'pruebas automatizadas, 0 fallos' },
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
      { valor: '89', texto: 'pruebas automatizadas' },
    ],
    stack: ['Node.js', 'Express', 'EJS', 'PostgreSQL', 'Sequelize', 'GitHub Actions', 'Render'],
    imagenes: [
      { src: 'img/visagshop-home.webp', alt: 'Página de inicio de VisagShop con el título Viste a tu manera, un jean y una gorra' },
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
      { valor: '101', texto: 'pruebas de API y de pantallas' },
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
    id: 'visagcompras',
    estado: 'En línea',
    nombre: 'VisagCompras',
    tipo: 'API de compras a proveedores para VisagShop',
    problema:
      'La tienda sabía cuántas unidades entraban al inventario, pero no a quién se las compró ni cuánto le costaron.',
    decisiones: [
      { titulo: 'Recibir una orden suma al inventario de VisagStock en una sola transacción', porque: 'si algo falla a la mitad, no queda mercancía recibida sin sumar ni sumada dos veces.' },
      { titulo: 'Todo cerrado por defecto, con JWT y dos roles', porque: 'una ruta nueva nunca queda abierta por olvido y el comprador no puede tocar el inventario.' },
      { titulo: 'Demo con cuentas de prueba que no toca el inventario real', porque: 'cualquiera la prueba como comprador o administrador sin dañar los datos de la tienda.' },
    ],
    resultados: [
      { valor: '183', texto: 'pruebas con xUnit' },
      { valor: '2', texto: 'roles con permisos distintos' },
      { valor: '429', texto: 'en el 6.º intento de inicio de sesión en un minuto' },
    ],
    stack: ['C#', '.NET 10', 'ASP.NET Core', 'EF Core', 'PostgreSQL', 'xUnit', 'Docker', 'GitHub Actions'],
    imagenes: [
      { src: 'img/visagcompras-docs.png', alt: 'Documentación de la API de VisagCompras con las cuentas de la demostración y las rutas de proveedores y órdenes de compra' },
    ],
    enlaces: [
      { texto: 'Probar la demo', url: 'https://visagcompras.onrender.com/docs', nota: 'Puede tardar cerca de un minuto en despertar' },
      { texto: 'Ver el código', url: 'https://github.com/stiven-triana-dev/VisagCompras' },
    ],
  },
  {
    id: 'visagtrm',
    estado: 'En línea',
    nombre: 'VisagTRM',
    tipo: 'Bot de Telegram con la TRM del dólar y alertas',
    problema:
      'Saber cuándo el dólar cruza un valor sin tener que revisarlo todos los días, y que el aviso nunca se pierda ni llegue dos veces.',
    decisiones: [
      { titulo: 'Todo lo que se envía pasa por una cola de RabbitMQ con reintentos', porque: 'si Telegram falla o el servidor está dormido, el mensaje espera; si falla 3 veces, queda en una cola de fallidos en vez de perderse.' },
      { titulo: 'Patrón outbox: el aviso se guarda pendiente y luego se encola', porque: 'la base y la cola no comparten transacción; así un aviso no se pierde si el servidor cae en medio y nunca se repite la misma TRM.' },
      { titulo: 'Redis para caché y límite de mensajes, sin depender de él', porque: 'si Redis se cae, el bot sigue respondiendo: un servicio de apoyo no debe tumbar el principal.' },
    ],
    resultados: [
      { valor: '173', texto: 'pruebas, 20 con PostgreSQL, Redis y RabbitMQ reales' },
      { valor: '98 %', texto: 'de las líneas cubiertas por pruebas' },
      { valor: '5 → 11', texto: 'reglas rotas a propósito: fallaron 11 pruebas' },
    ],
    stack: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Redis', 'RabbitMQ', 'Testcontainers', 'Docker', 'GitHub Actions'],
    imagenes: [
      { src: 'img/visagtrm-chat.jpg', alt: 'Chat con el bot VisagTRM en Telegram: el saludo con los comandos, la TRM de hoy en 3.507,07 pesos y la lista de alertas' },
    ],
    enlaces: [
      { texto: 'Abrir el bot', url: 'https://t.me/VisagTrmBot', nota: 'La primera respuesta puede tardar cerca de un minuto si el bot está dormido' },
      { texto: 'Ver el código', url: 'https://github.com/stiven-triana-dev/VisagTRM' },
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
      { titulo: 'RAG con pgvector y búsqueda híbrida', porque: 'así responde dudas de tallas, pagos o envíos con los documentos de la tienda, cita la fuente y no inventa lo que no está.' },
    ],
    resultados: [
      { valor: '21/21', texto: 'preguntas encuentran el documento correcto' },
      { valor: '495', texto: 'pruebas con pytest' },
      { valor: '52', texto: 'casos de evaluación con el modelo real' },
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'RAG', 'API de Claude / Gemini', 'pytest', 'Docker'],
    imagenes: [
      { src: 'img/visagassist-chat.webp', alt: 'Chat de VisagAssist abierto en VisagShop respondiendo con gorras de 45.000 pesos y sus enlaces' },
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
      { valor: '49', texto: 'pruebas de navegador con Playwright' },
      { valor: '117', texto: 'comprobaciones de API con Newman' },
    ],
    stack: ['Playwright', 'TypeScript', 'Postman', 'Newman', 'GitHub Actions'],
    imagenes: [
      { src: 'img/visagqa-reporte.png', alt: 'Reporte de Playwright con las pruebas pasando y ningún fallo' },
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
      { titulo: 'Mi parte: los movimientos en C#, los sprites, las animaciones y el escenario del nivel 1', porque: 'el equipo era de tres estudiantes y nos repartimos el juego.' },
    ],
    resultados: [
      { valor: '2', texto: 'ponencias en encuentros de semilleros' },
      { valor: '3', texto: 'estudiantes en el equipo' },
    ],
    stack: ['Unity', 'C#', 'Inkscape', 'Blender', 'Metodología SUM'],
    imagenes: [],
    enlaces: [],
  },
]

export const trayectoria = [
  { fecha: 'Feb. 2024 – hoy', titulo: 'Ingeniería de Sistemas · UNISANGIL', texto: 'Séptimo semestre. Grado previsto: diciembre de 2027.' },
  { fecha: 'May. 2024 – hoy', titulo: 'Semillero de investigación GIBD-SI', texto: 'Grupo HYDRA. Proyecto Mundo Muelitas y 2 ponencias en encuentros de semilleros.' },
  { fecha: 'Ene. 2025 – Ene. 2026', titulo: 'Salvavidas · Hotel Castillo Resort San Gil', texto: 'Supervisión de la seguridad de los usuarios, prevención de riesgos y respuesta ante emergencias.' },
  { fecha: 'Ene. 2026 – Nov. 2026', titulo: 'Mesero · Restaurante MonteMalva y bar Hype Market', texto: 'Atención al cliente en alta demanda: mesas, pedidos y caja, coordinando con el equipo para cumplir los tiempos.' },
]

export const certificaciones = [
  {
    emisor: 'Oracle',
    nombre: 'Oracle Cloud Infrastructure Certified AI Foundations Associate',
    texto: 'Fundamentos de IA, machine learning, deep learning, IA generativa y los servicios de IA de Oracle Cloud.',
    detalles: ['Examen 1Z0-1122', 'ID 333913184OCI26AICFA'],
    verificar: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=6CC9D47CE269B579F33309329B79441A43C1F05ED351478440505F53FB7E76E6',
  },
  {
    emisor: 'Oracle',
    nombre: 'Oracle Agentic AI Certified Foundations Associate',
    texto: 'Agentes de IA, LangChain y OpenAI Agent Stack, Model Context Protocol (MCP) y agentes en Oracle Cloud y Oracle AI Database.',
    detalles: ['Examen 1Z0-1157', 'ID 333913184AAI26OFA'],
    verificar: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=3B860309CD41CDCAEFFF660EF2EF6C304732B901A0FE85282309F890334AC7F4',
  },
  {
    emisor: 'Oracle',
    nombre: 'Oracle Cloud Infrastructure Certified Foundations Associate',
    texto: 'Fundamentos de la nube de Oracle: regiones y dominios de disponibilidad, cómputo, redes (VCN), almacenamiento, identidad y seguridad, precios y soporte.',
    detalles: ['Examen 1Z0-1085', 'ID 333913184OCI26FNDCFA'],
    verificar: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=95CEBEEE208377AA118608C849C0CE683BA7E2176E7CF38E0A03FB515372E8E5',
  },
  {
    emisor: 'Postman',
    nombre: 'API Testing Learning Path - Completion Certificate (V12)',
    texto: 'Pruebas de API con Postman: un conjunto base de pruebas, manejo de errores, validación de datos, más cobertura y pruebas reutilizables.',
    detalles: ['Postman Academy', 'Ruta de 6 cursos', 'ID u9y2ujn2y83y'],
    verificar: 'https://verify.skilljar.com/c/u9y2ujn2y83y',
  },
  {
    emisor: 'Cisco',
    nombre: 'Conceptos básicos de redes',
    texto: 'Fundamentos de redes: direcciones IP, protocolos, TCP y UDP, redes inalámbricas, enrutamiento entre redes y servicios como DNS y DHCP.',
    detalles: ['Cisco Networking Academy', '17 módulos y examen final'],
    verificar: 'https://www.netacad.com/recognitions/verify/a55a83a7-047f-4d36-9211-6002c4be69e2',
  },
]

export const roles = ['Backend con Java y Spring Boot', 'QA y pruebas automatizadas', 'Datos con SQL', 'IA aplicada']

export const metodo = [
  {
    titulo: 'Entender el problema',
    texto: 'Qué se pide, para qué y qué existe ya.',
    ejemplo: 'En VisagQA recorrí la tienda antes de probarla y vi que el precio no viaja desde el navegador.',
  },
  {
    titulo: 'Identificar los datos',
    texto: 'Qué entra, qué sale y qué se puede tocar sin hacer daño.',
    ejemplo: 'En VisagStock: cada talla, sus unidades y los cinco movimientos que cambian el stock.',
  },
  {
    titulo: 'Construir la lógica',
    texto: 'Las reglas, los casos límite y lo que puede fallar.',
    ejemplo: 'Una prenda dañada no vuelve a la venta, y 8 despachos a la vez con 5 unidades dejan pasar solo 5.',
  },
  {
    titulo: 'Escribir el algoritmo',
    texto: 'El plan por etapas, antes de programar.',
    ejemplo: 'VisagQA se construyó en 4 etapas: tienda, inventario y UniGest, APIs y GitHub Actions.',
  },
  {
    titulo: 'Obtener el resultado',
    texto: 'Comprobarlo con pruebas, no con confianza.',
    ejemplo: 'UniGest corre 238 pruebas en cada cambio, con 0 fallos.',
  },
]

export const terminales = [
  {
    id: 'unigest',
    nombre: 'UniGest',
    comando: 'mvn test',
    pruebas: clasesDePrueba,
    resultado: ['Tests run: 238, Failures: 0, Errors: 0', 'BUILD SUCCESS'],
  },
  {
    id: 'visagshop',
    nombre: 'VisagShop',
    comando: 'npm test',
    pruebas: ['pages.test.js', 'orders.test.js', 'validations.test.js', 'exports.test.js', 'importCatalog.test.js', 'assistant.test.js', 'sprint4Contract.test.js', 'passwordReset.test.js', 'payments.test.js', 'mailer.test.js', 'database.test.js'],
    resultado: ['89 pruebas, 0 fallos', 'PostgreSQL real en GitHub Actions'],
  },
  {
    id: 'visagstock',
    nombre: 'VisagStock',
    comando: 'npm test',
    pruebas: ['api.test.ts', 'limite.test.ts', 'estado.test.ts', 'db.test.ts', 'formato.test.ts', 'FormularioMovimiento.test.tsx', 'Entrar.test.tsx', 'Minimo.test.tsx', 'paginas.test.tsx', 'sesion.test.tsx', 'aplicacion.test.tsx'],
    resultado: ['101 pruebas, 0 fallos', '8 despachos a la vez con 5 unidades: pasan 5'],
  },
  {
    id: 'visagcompras',
    nombre: 'VisagCompras',
    comando: 'dotnet test',
    pruebas: ['NitPruebas.cs', 'OrdenPruebas.cs', 'ProveedoresApiPruebas.cs', 'OrdenesApiPruebas.cs', 'CostosApiPruebas.cs', 'SesionApiPruebas.cs', 'RenovacionApiPruebas.cs', 'ClaveApiPruebas.cs', 'PermisosApiPruebas.cs', 'SeguridadApiPruebas.cs', 'UsuariosApiPruebas.cs', 'DemoApiPruebas.cs', 'ConexionPruebas.cs', 'ClaveJwtPruebas.cs'],
    resultado: ['Passed: 183, Failed: 0', 'PostgreSQL real en GitHub Actions'],
  },
  {
    id: 'visagtrm',
    nombre: 'VisagTRM',
    comando: 'mvn test',
    pruebas: ['ClienteTrmTest', 'AlertaTest', 'LectorComandosTest', 'NumerosTest', 'TextosTest', 'ClienteTelegramTest', 'TrmEnCacheTest', 'LimiteMensajesTest', 'MensajeriaTest', 'DireccionBaseDatosTest', 'BotIntegracionTest'],
    resultado: ['Tests run: 173, Failures: 0, Errors: 0', 'PostgreSQL, Redis y RabbitMQ reales'],
  },
  {
    id: 'visagassist',
    nombre: 'VisagAssist',
    comando: 'pytest',
    pruebas: ['test_agente.py', 'test_chat.py', 'test_herramientas.py', 'test_identidad.py', 'test_seguridad.py', 'test_ataques.py', 'test_conocimiento.py', 'test_informacion.py', 'test_rag_seguridad.py'],
    resultado: ['495 passed', 'RAG: 21/21 documentos correctos'],
  },
  {
    id: 'visagqa',
    nombre: 'VisagQA',
    comando: 'npx playwright test',
    pruebas: ['tienda/catalogo.spec.ts', 'tienda/carrito.spec.ts', 'tienda/pedido.spec.ts', 'tienda/cuentas.spec.ts', 'tienda/administracion.spec.ts', 'inventario/inventario.spec.ts', 'en-linea/unigest.spec.ts', 'en-linea/visagstock.spec.ts', 'en-linea/publicadas.spec.ts'],
    resultado: ['49 passed', 'API: 117 comprobaciones con Newman'],
  },
]

export const pilares = [
  {
    palabra: 'Backend',
    texto: 'APIs con Java y Spring Boot, Node.js y C# con .NET, con permisos por rol, colas de mensajes y seguridad pensada desde el diseño.',
  },
  {
    palabra: 'Pruebas',
    texto: 'Cada proyecto llega con sus pruebas automatizadas. Elige uno y córrelas:',
    terminal: true,
  },
  {
    palabra: 'Datos',
    texto: 'PostgreSQL, modelado relacional, dbt y Power BI para convertir datos desordenados en respuestas.',
  },
  {
    palabra: 'IA',
    texto: 'Un agente en producción que consulta con herramientas de solo lectura, responde con los documentos de la tienda (RAG con pgvector) y se mide con evaluaciones.',
  },
]

export const panel = {
  cifras: [
    { valor: '1.328', texto: 'pruebas automatizadas en mis proyectos' },
    { valor: '6', texto: 'aplicaciones publicadas en línea' },
    { valor: '6', texto: 'errores reales encontrados con VisagQA' },
    { valor: '+2', texto: 'años en un semillero de investigación' },
  ],
  barras: [
    { nombre: 'VisagAssist', valor: 495 },
    { nombre: 'UniGest', valor: 238 },
    { nombre: 'VisagCompras', valor: 183 },
    { nombre: 'VisagTRM', valor: 173 },
    { nombre: 'VisagStock', valor: 101 },
    { nombre: 'VisagShop', valor: 89 },
    { nombre: 'VisagQA', valor: 49 },
  ],
}

export const servicios = [
  { icono: 'servidor', titulo: 'Backend y APIs', texto: 'APIs REST con Spring Boot, Node.js o ASP.NET Core, roles y validación en el servidor.', prueba: 'UniGest · VisagCompras' },
  { icono: 'escudo', titulo: 'Pruebas y QA', texto: 'Pruebas unitarias, de integración, de API y de punta a punta en cada cambio.', prueba: 'VisagQA · 6 errores encontrados' },
  { icono: 'base', titulo: 'Bases de datos y SQL', texto: 'Modelos relacionales, migraciones versionadas y bloqueos para no vender de más.', prueba: 'PostgreSQL · Flyway' },
  { icono: 'grafica', titulo: 'Datos y tableros', texto: 'Limpieza con dbt, modelo estrella y tableros en Power BI.', prueba: 'VisagData' },
  { icono: 'chispa', titulo: 'IA aplicada', texto: 'Agentes con herramientas, RAG con pgvector, identidad firmada y evaluaciones.', prueba: 'VisagAssist · RAG' },
  { icono: 'pantalla', titulo: 'Frontend con React', texto: 'Interfaces en React y TypeScript que también funcionan en el celular.', prueba: 'VisagStock' },
]

export const tecnologias = [
  'Java',
  'Spring Boot',
  'Spring',
  'Spring Security',
  'C#',
  '.NET',
  'ASP.NET Core',
  'EF Core',
  'xUnit',
  'PostgreSQL',
  'pgvector',
  'Neon',
  'TypeScript',
  'JavaScript',
  'React',
  'Node.js',
  'Express',
  'Python',
  'FastAPI',
  'SQLAlchemy',
  'Pydantic',
  'Alembic',
  'JWT',
  'JUnit 5',
  'Mockito',
  'pytest',
  'Vitest',
  'Testing Library',
  'Playwright',
  'Postman',
  'Newman',
  'Redis',
  'RabbitMQ',
  'Testcontainers',
  'GitHub Actions',
  'Docker',
  'Git',
  'Maven',
  'Flyway',
  'Hibernate',
  'Sequelize',
  'Zod',
  'Swagger',
  'dbt',
  'DuckDB',
  'Power BI',
  'Claude',
  'Gemini',
  'Vite',
  'React Router',
  'HTML',
  'CSS',
  'EJS',
  'GSAP',
  'ESLint',
  'Render',
  'Unity',
]
