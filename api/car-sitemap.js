'use strict';

const SUPABASE_URL = 'https://coazpbxduyeiebwaztlu.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_qzXOYgtIqvFEHatC1Fxi7Q_2zazjHAu';
const SITE_URL = 'https://soukautomaroclatest.vercel.app';

function xmlEscape(value) {
  return String(value).replace(/[&<>"']/g, function (char) {
    return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[char];
  });
}

module.exports = async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    res.statusCode = 405;
    return res.end('Method not allowed');
  }

  try {
    const query = new URLSearchParams({
      select: 'id,created_at',
      status: 'eq.approved',
      order: 'created_at.desc',
      limit: '5000'
    });
    const upstream = await fetch(SUPABASE_URL + '/rest/v1/car_listings?' + query.toString(), {
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: 'Bearer ' + SUPABASE_ANON_KEY,
        Accept: 'application/json',
        Range: '0-4999'
      }
    });
    if (!upstream.ok) throw new Error('Could not load approved listings');
    const rows = await upstream.json();
    const urls = (Array.isArray(rows) ? rows : []).filter(function (car) {
      return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(String(car.id || ''));
    }).map(function (car) {
      const loc = SITE_URL + '/car/' + encodeURIComponent(car.id);
      const date = car.created_at ? new Date(car.created_at) : null;
      const lastmod = date && !Number.isNaN(date.getTime())
        ? '<lastmod>' + date.toISOString().slice(0, 10) + '</lastmod>'
        : '';
      return '<url><loc>' + xmlEscape(loc) + '</loc>' + lastmod + '</url>';
    }).join('');

    const xml = '<?xml version="1.0" encoding="UTF-8"?>' +
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls + '</urlset>';
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=900');
    return res.end(req.method === 'HEAD' ? '' : xml);
  } catch (error) {
    res.statusCode = 503;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    return res.end('Car sitemap temporarily unavailable');
  }
};
