export const aplicaciones = [
  'https://unigest-d9zx.onrender.com/api/v1/estado',
  'https://visagshop.onrender.com/health',
  'https://visagstock.onrender.com/api/estado',
  'https://visagcompras.onrender.com/api/estado',
  'https://visagassist.onrender.com/api/v1/estado',
  'https://visagtrm.onrender.com/api/estado',
]

export function despertarAplicaciones({ pedir = fetch, almacen = sessionStorage } = {}) {
  try {
    if (almacen.getItem('apps-despiertas')) return 0
    almacen.setItem('apps-despiertas', '1')
  } catch {
    return 0
  }
  for (const url of aplicaciones) {
    pedir(url, { mode: 'no-cors', cache: 'no-store', credentials: 'omit', keepalive: true }).catch(() => {})
  }
  return aplicaciones.length
}
