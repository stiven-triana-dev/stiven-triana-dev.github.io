import {
  siOpenjdk,
  siSpringboot,
  siSpring,
  siSpringsecurity,
  siDotnet,
  siNeon,
  siSqlalchemy,
  siPydantic,
  siJsonwebtokens,
  siReactrouter,
  siHtml5,
  siCss,
  siEjs,
  siGsap,
  siEslint,
  siPostgresql,
  siTypescript,
  siJavascript,
  siReact,
  siNodedotjs,
  siExpress,
  siPython,
  siFastapi,
  siJunit5,
  siPytest,
  siVitest,
  siTestinglibrary,
  siPostman,
  siGithubactions,
  siDocker,
  siGit,
  siApachemaven,
  siFlyway,
  siHibernate,
  siSequelize,
  siZod,
  siSwagger,
  siDuckdb,
  siClaude,
  siGooglegemini,
  siVite,
  siRender,
  siUnity,
} from 'simple-icons'

const logos = {
  Java: siOpenjdk,
  'Spring Boot': siSpringboot,
  Spring: siSpring,
  'Spring Security': siSpringsecurity,
  '.NET': siDotnet,
  'ASP.NET Core': siDotnet,
  Neon: siNeon,
  SQLAlchemy: siSqlalchemy,
  Pydantic: siPydantic,
  JWT: siJsonwebtokens,
  'React Router': siReactrouter,
  HTML: siHtml5,
  CSS: siCss,
  EJS: siEjs,
  GSAP: siGsap,
  ESLint: siEslint,
  PostgreSQL: siPostgresql,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  React: siReact,
  'Node.js': siNodedotjs,
  Express: siExpress,
  Python: siPython,
  FastAPI: siFastapi,
  'JUnit 5': siJunit5,
  pytest: siPytest,
  Vitest: siVitest,
  'Testing Library': siTestinglibrary,
  Postman: siPostman,
  'GitHub Actions': siGithubactions,
  Docker: siDocker,
  Git: siGit,
  Maven: siApachemaven,
  Flyway: siFlyway,
  Hibernate: siHibernate,
  Sequelize: siSequelize,
  Zod: siZod,
  Swagger: siSwagger,
  DuckDB: siDuckdb,
  Claude: siClaude,
  Gemini: siGooglegemini,
  Vite: siVite,
  Render: siRender,
  Unity: siUnity,
}

function oscuro(hex) {
  const n = parseInt(hex, 16)
  const r = (n >> 16) & 255
  const g = (n >> 8) & 255
  const b = n & 255
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 70
}

const siglasPropias = {
  Playwright: 'PW',
  pgvector: 'PG',
  Alembic: 'AL',
  Newman: 'NW',
  Mockito: 'MK',
  dbt: 'dbt',
  'Power BI': 'BI',
  'C#': 'C#',
  'EF Core': 'EF',
  xUnit: 'xU',
}

export function LogoTecnologia({ nombre }) {
  const icono = logos[nombre]
  if (!icono) {
    const siglas =
      siglasPropias[nombre] ??
      nombre
        .split(' ')
        .map((p) => p[0])
        .join('')
        .slice(0, 3)
    return (
      <span className="tec__siglas" aria-hidden="true">
        {siglas}
      </span>
    )
  }
  const color = oscuro(icono.hex) ? 'currentColor' : `#${icono.hex}`
  return (
    <svg className="tec__logo" viewBox="0 0 24 24" aria-hidden="true" style={{ '--marca': color }}>
      <path d={icono.path} />
    </svg>
  )
}

const trazos = {
  servidor: (
    <>
      <rect x="3" y="4" width="18" height="7" rx="2" />
      <rect x="3" y="13" width="18" height="7" rx="2" />
      <path d="M7 7.5h.01M7 16.5h.01M11 7.5h6M11 16.5h6" />
    </>
  ),
  escudo: (
    <>
      <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.9 7.5-9.5V6Z" />
      <path d="m8.8 12 2.2 2.2 4.4-4.6" />
    </>
  ),
  base: (
    <>
      <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
      <path d="M4.5 5.5v6.5c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8V5.5" />
      <path d="M4.5 12v6.5c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8V12" />
    </>
  ),
  grafica: (
    <>
      <path d="M4 20h16" />
      <rect x="5.5" y="11" width="3" height="6.5" rx="1" />
      <rect x="10.5" y="7" width="3" height="10.5" rx="1" />
      <rect x="15.5" y="4" width="3" height="13.5" rx="1" />
    </>
  ),
  chispa: (
    <>
      <path d="M12 3.5 13.9 9 19.5 11 13.9 13 12 18.5 10.1 13 4.5 11 10.1 9Z" />
      <path d="M18.5 3.5v3M17 5h3M5.5 17.5v3M4 19h3" />
    </>
  ),
  pantalla: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8.5 20h7M12 16v4M8 9.5l-2 1.5 2 1.5M16 9.5l2 1.5-2 1.5M13 8.5l-2 5" />
    </>
  ),
}

export function IconoServicio({ nombre }) {
  return (
    <svg className="servicio__icono" viewBox="0 0 24 24" aria-hidden="true">
      {trazos[nombre]}
    </svg>
  )
}
