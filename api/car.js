'use strict';

const SUPABASE_URL = 'https://coazpbxduyeiebwaztlu.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_qzXOYgtIqvFEHatC1Fxi7Q_2zazjHAu';
const SITE_URL = 'https://soukautomaroclatest.vercel.app';

function escapeHtml(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, function (char) {
    return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char];
  });
}

function sendPage(res, status, html) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Cache-Control', status === 200
    ? 'public, s-maxage=60, stale-while-revalidate=300'
    : 'no-store');
  res.end(html);
}

module.exports = async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    res.statusCode = 405;
    return res.end('Method not allowed');
  }

  const id = String((req.query && req.query.id) || '');
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) {
    return sendPage(res, 404, '<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><title>الإعلان غير موجود | Souk Auto Maroc</title><h1>الإعلان غير موجود</h1><p><a href="/">الرجوع إلى Souk Auto Maroc</a></p></html>');
  }

  try {
    const query = new URLSearchParams({
      select: 'id,brand,model,year,city,price_mad,fuel,transmission,description,image_urls,created_at',
      id: 'eq.' + id,
      status: 'eq.approved',
      limit: '1'
    });
    const upstream = await fetch(SUPABASE_URL + '/rest/v1/car_listings?' + query.toString(), {
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: 'Bearer ' + SUPABASE_ANON_KEY,
        Accept: 'application/json'
      }
    });
    if (!upstream.ok) throw new Error('Listing lookup failed');
    const rows = await upstream.json();
    const car = Array.isArray(rows) ? rows[0] : null;
    if (!car) {
      return sendPage(res, 404, '<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="robots" content="noindex,follow"><title>الإعلان غير متاح | Souk Auto Maroc</title><main><h1>هاد الإعلان ما بقاش متاح</h1><p>يمكن الإعلان مازال قيد المراجعة أو تحيد من الموقع.</p><a href="/">تصفح السيارات في Souk Auto Maroc</a></main></html>');
    }

    const titleName = [car.brand, car.model].filter(Boolean).join(' ').trim() || 'سيارة للبيع';
    const year = car.year || '';
    const city = car.city || 'المغرب';
    const priceNumber = Number(car.price_mad);
    const price = Number.isFinite(priceNumber) ? priceNumber.toLocaleString('fr-MA') : '';
    const titleCore = [titleName, year, 'في', city].filter(Boolean).join(' ');
    const title = (titleCore.length > 42 ? titleCore.slice(0, 42).trim() : titleCore) + ' | Souk Auto Maroc';
    const rawDescription = String(car.description || 'شاهد معلومات السيارة وتواصل مع البائع عبر Souk Auto Maroc.').replace(/\s+/g, ' ').trim();
    const description = ('إعلان ' + titleName + ' سنة ' + year + ' للبيع في ' + city + ' بالمغرب. ' +
      (price ? 'الثمن ' + price + ' درهم. ' : '') + rawDescription).slice(0, 280);
    const canonical = SITE_URL + '/car/' + encodeURIComponent(id);
    const appLink = SITE_URL + '/?car=' + encodeURIComponent(id);
    const allowedImagePrefix = SUPABASE_URL + '/storage/v1/object/public/car-images/';
    const image = Array.isArray(car.image_urls)
      ? car.image_urls.find(function (url) {
          return typeof url === 'string' && url.startsWith(allowedImagePrefix) && !/[\r\n]/.test(url);
        })
      : null;
    const imageUrl = image || SITE_URL + '/icons/icon-512.png';
    const details = [
      ['السنة', year || 'غير محددة'],
      ['المدينة', city],
      ['الوقود', car.fuel || 'غير محدد'],
      ['ناقل الحركة', car.transmission || 'غير محدد'],
      ['الثمن', price ? price + ' DH' : 'اتصل لمعرفة الثمن']
    ];
    const detailHtml = details.map(function (item) {
      return '<li><strong>' + escapeHtml(item[0]) + ':</strong> ' + escapeHtml(item[1]) + '</li>';
    }).join('');
    const photoHtml = image
      ? '<img src="' + escapeHtml(imageUrl) + '" alt="صورة ' + escapeHtml(titleName) + ' للبيع في ' + escapeHtml(city) + '" width="900" height="600" loading="eager" fetchpriority="high" decoding="async">'
      : '<div class="no-photo">🚘 صورة السيارة غير متوفرة</div>';

    const structuredData = JSON.stringify([
      {
        '@context': 'https://schema.org',
        '@type': 'Vehicle',
        name: titleName + (year ? ' ' + year : ''),
        brand: car.brand ? { '@type': 'Brand', name: car.brand } : undefined,
        model: car.model || undefined,
        fuelType: car.fuel || undefined,
        vehicleTransmission: car.transmission || undefined,
        description: rawDescription,
        image: imageUrl,
        url: canonical,
        offers: priceNumber > 0 ? {
          '@type': 'Offer',
          url: canonical,
          price: priceNumber,
          priceCurrency: 'MAD',
          availability: 'https://schema.org/InStock'
        } : undefined
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: SITE_URL + '/' },
          { '@type': 'ListItem', position: 2, name: titleName + (year ? ' ' + year : '') + ' في ' + city, item: canonical }
        ]
      }
    ]).replace(/</g, '\\u003c');

    const html = '<!doctype html><html lang="ar" dir="rtl"><head>' +
      '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<link rel="preconnect" href="https://coazpbxduyeiebwaztlu.supabase.co" crossorigin>' +
      '<meta name="robots" content="index,follow,max-image-preview:large">' +\n      '<script type="application/ld+json">' + structuredData + '</script>' +
      '<title>' + escapeHtml(title) + '</title>' +
      '<meta name="description" content="' + escapeHtml(description) + '">' +
      '<link rel="canonical" href="' + escapeHtml(canonical) + '">' +
      '<meta property="og:locale" content="ar_MA"><meta property="og:type" content="product">' +
      '<meta property="og:site_name" content="Souk Auto Maroc"><meta property="og:title" content="' + escapeHtml(title) + '">' +
      '<meta property="og:description" content="' + escapeHtml(description) + '">' +
      '<meta property="og:url" content="' + escapeHtml(canonical) + '">' +
      '<meta property="og:image" content="' + escapeHtml(imageUrl) + '"><meta property="og:image:alt" content="صورة ' + escapeHtml(titleName) + '">' +
      '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="' + escapeHtml(title) + '">' +
      '<meta name="twitter:description" content="' + escapeHtml(description) + '"><meta name="twitter:image" content="' + escapeHtml(imageUrl) + '">' +
      '<style>body{margin:0;padding:18px;background:#f3f6fa;color:#172033;font-family:system-ui,Tahoma,sans-serif;line-height:1.8}main{max-width:850px;margin:auto;background:#fff;padding:20px;border-radius:18px;box-shadow:0 8px 28px #102a4312}h1,h2{color:#12365b}img{display:block;width:100%;height:auto;max-height:520px;object-fit:contain;background:#edf2f7;border-radius:14px}.no-photo{padding:70px 10px;text-align:center;background:#edf2f7;border-radius:14px}li{margin:8px 0}.price{font-size:25px;font-weight:800;color:#16834a}.cta{display:inline-block;padding:12px 18px;background:#1769aa;color:#fff;text-decoration:none;border-radius:11px;font-weight:700}a{color:#1769aa}</style>' +
      '</head><body><main><p><a href="/">Souk Auto Maroc 🇲🇦</a></p><h1>' + escapeHtml(titleName + ' ' + year + ' للبيع في ' + city) + '</h1>' +
      photoHtml + (price ? '<p class="price">' + escapeHtml(price) + ' DH</p>' : '') +
      '<h2>معلومات السيارة</h2><ul>' + detailHtml + '</ul>' +
      (car.description ? '<h2>وصف السيارة</h2><p>' + escapeHtml(car.description) + '</p>' : '<h2>وصف السيارة</h2><p>لم يضف البائع وصفاً إضافياً لهذه السيارة. يمكنك التواصل معه لمعرفة حالتها والتفاصيل التي تهمك.</p>') +
      '<h2>معلومات مهمة قبل الشراء</h2><p>قبل الاتفاق على شراء ' + escapeHtml(titleName) + '، تأكد من مطابقة معلومات الإعلان مع وثائق السيارة، واطلب معاينتها وتجربتها وفحصها لدى مختص. تحقق من حالة المحرك والهيكل والعداد، واسأل عن الصيانة والحوادث السابقة إن وجدت.</p>' +
      '<h2>السيارة في ' + escapeHtml(city) + '</h2><p>هذا الإعلان مخصص لسيارة معروضة في ' + escapeHtml(city) + ' بالمغرب. الثمن والمواصفات المعروضة مصدرها بيانات الإعلان، ومن الأفضل تأكيد توفر السيارة والثمن النهائي مباشرة مع البائع قبل التنقل أو دفع أي مبلغ.</p>' +
      '<h2>شنو خاصك تتأكد منو قبل شراء هاد السيارة؟</h2><ul><li>طلب من البائع يوريك البطاقة الرمادية والوثائق الأصلية، وتأكد أن المعلومات مطابقة للسيارة.</li><li>عاين السيارة فالنهار وفي مكان آمن، وشوف الهيكل والطلاء والعجلات والزجاج والأضواء.</li><li>شغل المحرك وخليه يخدم، وانتبه لأي صوت أو دخان أو ضوء تحذير غير عادي.</li><li>جرب السيارة بموافقة البائع، وتأكد من الفرامل والتوجيه وناقل الحركة.</li><li>إلى أمكن، دير فحص عند ميكانيكي مستقل قبل دفع التسبيق أو إتمام البيع.</li></ul>' +
      '<h2>كيفاش تقارن الثمن؟</h2><p>قارن هاد الإعلان مع سيارات من نفس الماركة والموديل والسنة، وخذ بعين الاعتبار المسافة المقطوعة وحالة الهيكل والمحرك والتجهيزات وسجل الصيانة. اختلاف الثمن بين سيارتين ممكن يكون عندو أسباب كثيرة؛ ما تعتمدش على إعلان واحد باش تحكم على القيمة الحقيقية. سول البائع واش الثمن قابل للتفاوض، وطلب توضيح أي معلومة ناقصة قبل ما تمشي تشوف السيارة.</p>' +
      '<h2>أسئلة شائعة</h2><h3>واش السيارة مازالت متوفرة؟</h3><p>حالة التوفر كتقدر تتبدل. تواصل مع البائع مباشرة من خلال زر فتح الإعلان باش تتأكد قبل التنقل.</p><h3>واش الثمن نهائي؟</h3><p>الثمن الظاهر هو اللي تسجل فالإعلان، وأي تفاوض أو مصاريف إضافية خاصها تتأكد مباشرة مع البائع.</p><h3>واش نقدر نشري بلا معاينة؟</h3><p>الأفضل ما تدفع حتى مبلغ قبل ما تشوف السيارة وتتحقق من الوثائق والحالة ديالها، وتستعين بمختص إذا احتجتي.</p>' +
      '<p><a class="cta" href="' + escapeHtml(appLink) + '">فتح الإعلان والتواصل مع البائع</a></p>' +
      '<nav aria-label="روابط مفيدة"><p><a href="/">تصفح جميع السيارات للبيع في المغرب</a></p><p><a href="/souk-auto-maroc.html">دليل شراء سيارة مستعملة في المغرب</a></p><p><a href="/vendre-voiture-maroc.html">دليل بيع سيارتك في المغرب</a></p></nav></main></body></html>';

    return sendPage(res, 200, req.method === 'HEAD' ? '' : html);
  } catch (error) {
    return sendPage(res, 503, '<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="robots" content="noindex"><title>تعذر تحميل الإعلان</title><main><h1>تعذر تحميل الإعلان حالياً</h1><p>حاول مرة أخرى بعد قليل.</p><a href="/">الرجوع إلى الموقع</a></main></html>');
  }
};
