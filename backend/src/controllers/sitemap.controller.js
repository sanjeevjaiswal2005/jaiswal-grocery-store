import { Product, Category } from '../models/index.js';

const SITE_URL = process.env.SITE_URL || 'https://jaiswalgrocery.store';

function url(loc, lastmod, priority) {
  return `<url><loc>${loc}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}<priority>${priority}</priority></url>`;
}

export async function generateSitemap(req, res) {
  const [products, categories] = await Promise.all([
    Product.find({ active: true }).select('_id updatedAt').lean(),
    Category.find({ active: true }).select('_id updatedAt').lean(),
  ]);

  const staticUrls = [
    url(SITE_URL + '/', null, '1.0'),
    url(SITE_URL + '/shop', null, '0.9'),
  ];
  const categoryUrls = categories.map(c => url(`${SITE_URL}/shop?category=${c._id}`, c.updatedAt?.toISOString(), '0.7'));
  const productUrls = products.map(p => url(`${SITE_URL}/product/${p._id}`, p.updatedAt?.toISOString(), '0.6'));

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...staticUrls, ...categoryUrls, ...productUrls].join('\n')}\n</urlset>`;

  res.set('Content-Type', 'application/xml');
  res.send(xml);
}
