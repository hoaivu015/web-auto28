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
  res.setHeader('Cache-Control', dynamicStaticCache);
  res.sendFile(path.join(__dirname, 'cars_data.js'));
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
