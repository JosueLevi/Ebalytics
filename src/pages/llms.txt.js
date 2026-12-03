// Resumen del sitio para buscadores con IA (estándar llms.txt)
import { getCollection } from 'astro:content';
import { SITE } from '../config';

export async function GET(context) {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  const base = context.site.toString().replace(/\/$/, '');
  const body = `# ${SITE.name}

> ${SITE.description}

Ebalytics es una consultora de inteligencia de negocio y mejora continua con sede en ${SITE.city}. Trabaja con pequeñas y medianas empresas de transporte y logística, comercio y servicios.

## Servicios
- Reportes financieros: flujo de caja, estado de resultados por línea, cuentas por cobrar y por pagar, costos y presupuesto.
- Reportes comerciales: ventas por cliente, producto y vendedor, embudo comercial, retorno de marketing.
- Reportes operativos: productividad, tiempos de ciclo, inventarios, procedimientos estándar.
- Herramientas: Power BI para tableros y SQL para centralizar los datos.
- Método: ciclo de mejora continua PHVA (Planificar, Hacer, Verificar, Actuar).

## Páginas
- [Inicio](${base}/)
- [Blog](${base}/blog/)
${posts.map((p) => `- [${p.data.title}](${base}/blog/${p.id}/): ${p.data.description}`).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
