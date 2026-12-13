const express = require('express');
const path = require('path');
const fs = require('fs');
const compression = require('compression');

const app = express();
const PORT = process.env.PORT || 5000;

// Enable gzip compression for better performance (CWV LCP optimization)
app.use(compression());

// Serve assets and static files with caching (stale-while-revalidate standard)
const immutableCache = 'public, max-age=31536000, stale-while-revalidate=86400, immutable';
const dynamicStaticCache = 'public, max-age=86400, stale-while-revalidate=604800';

app.use('/assets', express.static(path.join(__dirname, 'assets'), { maxAge: immutableCache }));
app.use('/modules', express.static(path.join(__dirname, 'modules'), { maxAge: immutableCache }));

// Serve core static files with proper caching headers
app.get('/style.css', (req, res) => {
  res.setHeader('Cache-Control', dynamicStaticCache);
  res.sendFile(path.join(__dirname, 'style.css'));
});
app.get('/style_guide.css', (req, res) => {
  res.setHeader('Cache-Control', dynamicStaticCache);
  res.sendFile(path.join(__dirname, 'style_guide.css'));
});
app.get('/main.js', (req, res) => {
  res.setHeader('Cache-Control', dynamicStaticCache);
  res.sendFile(path.join(__dirname, 'main.js'));
});
app.get('/cars_data.js', (req, res) => {
  res.setHeader('Cache-Control', 'no-cache, must-revalidate');
  res.sendFile(path.join(__dirname, 'cars_data.js'));
});
app.get('/trims_data.js', (req, res) => {
  res.setHeader('Cache-Control', dynamicStaticCache);
  res.sendFile(path.join(__dirname, 'trims_data.js'));
});
app.get('/sw.js', (req, res) => {
  res.setHeader('Cache-Control', 'no-cache, must-revalidate');
  res.sendFile(path.join(__dirname, 'sw.js'));
});
app.get('/sitemap.xml', (req, res) => res.sendFile(path.join(__dirname, 'sitemap.xml')));
app.get('/robots.txt', (req, res) => res.sendFile(path.join(__dirname, 'robots.txt')));
app.get('/llms.txt', (req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', dynamicStaticCache);
  res.sendFile(path.join(__dirname, 'llms.txt'));
});
app.get('/llms-full.txt', (req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', dynamicStaticCache);
  res.sendFile(path.join(__dirname, 'llms-full.txt'));
});

const { generateShowroomHtml } = require('./build_landing.js');

const cachedShowroomByModel = {};

// Real-time component assembly helper for / and /showroom and model SEO routes with In-Memory Caching (Production Only)
function getShowroomHtml(modelSlug) {
  const cacheKey = modelSlug || 'all';
  if (process.env.NODE_ENV === 'production' && cachedShowroomByModel[cacheKey]) return cachedShowroomByModel[cacheKey];
  try {
    if (process.env.NODE_ENV !== 'production') {
      delete require.cache[require.resolve('./build_landing.js')];
    }
    const { generateShowroomHtml: freshGenerateShowroomHtml } = require('./build_landing.js');
    cachedShowroomByModel[cacheKey] = freshGenerateShowroomHtml(modelSlug);
    return cachedShowroomByModel[cacheKey];
  } catch (err) {
    console.error('Error in getShowroomHtml:', err);
    return fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
  }
}

// Pretty URLs mapping (301 redirects for legacy aliases to prevent duplicate content)
app.get('/', (req, res) => {
  res.setHeader('Cache-Control', 'no-cache, must-revalidate');
  res.send(getShowroomHtml());
});
app.get('/index.html', (req, res) => res.redirect(301, '/'));
app.get('/showroom', (req, res) => res.redirect(301, '/'));
app.get('/dinh-gia', (req, res) => res.redirect(301, '/dinh-gia-ban-xe'));
app.get('/sell', (req, res) => res.redirect(301, '/dinh-gia-ban-xe'));
app.get('/dinh-gia-ban-xe', (req, res) => {
  res.setHeader('Cache-Control', 'no-cache, must-revalidate');
  res.sendFile(path.join(__dirname, 'dinh-gia-ban-xe.html'));
});
app.get('/huong-dan', (req, res) => res.redirect(301, '/huong-dan-phap-ly'));
app.get('/huong-dan-phap-ly', (req, res) => {
  res.setHeader('Cache-Control', 'no-cache, must-revalidate');
  res.sendFile(path.join(__dirname, 'huong-dan-phap-ly.html'));
});
app.get('/huong-dan-mua-xe-dien', (req, res) => {
  res.setHeader('Cache-Control', 'no-cache, must-revalidate');
  res.sendFile(path.join(__dirname, 'huong-dan-mua-xe-dien.html'));
});
app.get('/tinh-tra-gop', (req, res) => {
  res.setHeader('Cache-Control', 'no-cache, must-revalidate');
  res.sendFile(path.join(__dirname, 'tinh-tra-gop.html'));
});
app.get('/tinh-tra-gop.html', (req, res) => res.redirect(301, '/tinh-tra-gop'));
app.get('/du-toan-tra-gop', (req, res) => res.redirect(301, '/tinh-tra-gop'));
app.get('/studio', (req, res) => res.redirect(301, '/auto28-studio'));
app.get('/auto28-studio', (req, res) => {
  res.setHeader('Cache-Control', 'no-cache, must-revalidate');
  res.sendFile(path.join(__dirname, 'auto28-studio.html'));
});

// Localhost-only Auto 28 Studio API (disabled in production, CSRF-checked)
if (process.env.NODE_ENV !== 'production') {
  const FORBIDDEN_BATTERY_REGEX = /Xe sở hữu pin|Mua đứt pin/i;

  function requireLocalStudio(req, res, next) {
    const host = (req.hostname || '').toLowerCase();
    const remote = req.socket && req.socket.remoteAddress ? req.socket.remoteAddress : '';
    const origin = req.headers.origin || '';
    const isLocalHost = host === 'localhost' || host === '127.0.0.1' || host === '::1';
    const isLocalIp = remote === '127.0.0.1' || remote === '::1' || remote === '::ffff:127.0.0.1';
    const isOriginOk = !origin || /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin);
    if (!isLocalHost || !isLocalIp || !isOriginOk) {
      return res.status(403).json({ ok: false, error: 'Forbidden: localhost only' });
    }
    return next();
  }

  function readCarsDataFromDisk() {
    const raw = fs.readFileSync(path.join(__dirname, 'cars_data.js'), 'utf8');
    const match = raw.match(/window\.staticCarsData\s*=\s*(\[[\s\S]*\]);?/);
    if (!match) throw new Error('Không đọc được mảng window.staticCarsData trong cars_data.js');
    return JSON.parse(match[1].replace(/;\s*$/, ''));
  }

  app.get('/api/local/health', requireLocalStudio, (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({ ok: true, mode: 'local-studio' });
  });

  app.get('/api/local/cars', requireLocalStudio, (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    try {
      const cars = readCarsDataFromDisk();
      res.json({ ok: true, cars });
    } catch (err) {
      res.status(500).json({ ok: false, error: err.message });
    }
  });

  app.post('/api/local/save-cars', requireLocalStudio, express.json({ limit: '5mb' }), (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    try {
      const cars = req.body && Array.isArray(req.body.cars) ? req.body.cars : null;
      if (!cars || cars.length === 0) {
        return res.status(400).json({ ok: false, error: 'Danh sách xe không hợp lệ hoặc đang rỗng.' });
      }

      const normalized = cars.map((car, idx) => {
        const name = String(car && car.name || '').trim();
        const imageUrl = String(car && car.image_url || '').trim();
        if (!name || !imageUrl) {
          throw new Error(`Xe vị trí #${idx + 1} bị thiếu tên xe hoặc ảnh đại diện.`);
        }
        const entry = {
          id: Number(car.id) || (Date.now() + idx),
          name,
          year: parseInt(car.year, 10) || new Date().getFullYear(),
          odo: Math.max(0, parseInt(car.odo, 10) || 0),
          color: String(car.color || '').trim(),
          battery_type: String(car.battery_type || '').trim(),
          sale_price: Math.max(0, parseInt(car.sale_price, 10) || 0),
          status: car.status === 'SOLD' ? 'SOLD' : 'IN_STOCK',
          image_url: imageUrl,
          notes: String(car.notes || '').trim(),
          detail_images_list: String(car.detail_images_list || '').trim()
        };
        if (car.image_position && String(car.image_position).trim()) {
          entry.image_position = String(car.image_position).trim();
        }
        return entry;
      });

      const fileContent = `window.staticCarsData = ${JSON.stringify(normalized, null, 2)};\n`;
      if (FORBIDDEN_BATTERY_REGEX.test(fileContent)) {
        return res.status(400).json({ ok: false, error: 'Vi phạm quy tắc thuật ngữ pin: chỉ dùng "Xe mua pin" hoặc "Xe thuê pin".' });
      }

      const carsFilePath = path.join(__dirname, 'cars_data.js');
      const backupDir = path.join(__dirname, 'scratch', 'backups');
      fs.mkdirSync(backupDir, { recursive: true });
      if (fs.existsSync(carsFilePath)) {
        fs.copyFileSync(carsFilePath, path.join(backupDir, 'cars_data.prev.js'));
      }

      fs.writeFileSync(carsFilePath, fileContent, 'utf8');

      // Clear in-memory cache and rebuild index.html + 12 static model SEO pages + 9 comparison SEO pages
      Object.keys(cachedShowroomByModel).forEach((k) => delete cachedShowroomByModel[k]);
      delete require.cache[require.resolve('./build_landing.js')];
      const { buildLandingPage } = require('./build_landing.js');
      buildLandingPage();
      try {
        delete require.cache[require.resolve('./scripts/build_compare_pages.js')];
        const { buildComparePages } = require('./scripts/build_compare_pages.js');
        buildComparePages();
      } catch (cmpErr) {
        console.warn('Warning: buildComparePages skipped:', cmpErr.message);
      }

      const activeCars = normalized.filter((c) => c.status !== 'SOLD').length;
      const soldCars = normalized.length - activeCars;
      res.json({
        ok: true,
        totalCars: normalized.length,
        activeCars,
        soldCars,
        builtPages: 22
      });
    } catch (err) {
      res.status(400).json({ ok: false, error: err.message });
    }
  });
}

// Dynamic car pages routing -> Serve SEO-optimized Showroom HTML (200 OK with dedicated Title, Canonical & active filter)
const carsList = ['vf3', 'vf5', 'vf6', 'vf7', 'vf8', 'vf9', 'vfe34', 'limo', 'mpv', 'lux-a', 'lux-sa', 'fadil'];
carsList.forEach(car => {
  app.get(`/${car}`, (req, res) => {
    res.setHeader('Cache-Control', 'no-cache, must-revalidate');
    res.send(getShowroomHtml(car));
  });
  // Dedicated valuation routes (/dinh-gia-:model -> serve dinh-gia-:model.html)
  app.get(`/dinh-gia-${car}`, (req, res) => {
    res.setHeader('Cache-Control', 'no-cache, must-revalidate');
    const filePath = path.join(__dirname, `dinh-gia-${car}.html`);
    if (fs.existsSync(filePath)) {
      res.sendFile(filePath);
    } else {
      res.sendFile(path.join(__dirname, 'dinh-gia-ban-xe.html'));
    }
  });
});

// Comparison SEO Cluster routes (1 Hub + 8 Spoke pages)
const compareRoutes = [
  'so-sanh-xe', 'so-sanh-lux-a', 'so-sanh-lux-sa', 'so-sanh-fadil',
  'so-sanh-vf6', 'so-sanh-vf7', 'so-sanh-vf8', 'so-sanh-vf9', 'so-sanh-limo-mpv7'
];
compareRoutes.forEach(slug => {
  app.get(`/${slug}`, (req, res) => {
    res.setHeader('Cache-Control', 'no-cache, must-revalidate');
    res.sendFile(path.join(__dirname, `${slug}.html`));
  });
});

// Fallback all other static files with optimized Cache-Control headers
app.use(express.static(__dirname, {
  setHeaders: (res, filePath) => {
    if (filePath.endsWith('.html')) {
      res.setHeader('Cache-Control', 'no-cache, must-revalidate');
    } else if (filePath.endsWith('.css') || filePath.endsWith('.js')) {
      res.setHeader('Cache-Control', 'public, max-age=86400, stale-while-revalidate=604800');
    } else if (filePath.match(/\.(jpg|jpeg|png|gif|svg|webp|avif|woff2)$/)) {
      res.setHeader('Cache-Control', 'public, max-age=31536000, stale-while-revalidate=86400, immutable');
    }
  }
}));

// Start the server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`=========================================`);
  console.log(`🚀 Landing Page server running at:`);
  console.log(`   http://localhost:${PORT}`);
  console.log(`=========================================`);
});
