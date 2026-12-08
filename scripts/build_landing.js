const path = require('path');

// Thin wrapper delegating directly to the Single Source of Truth root build_landing.js
const rootBuilder = require(path.join(__dirname, '..', 'build_landing.js'));
if (require.main === module && typeof rootBuilder.buildLandingPage === 'function') {
  rootBuilder.buildLandingPage();
}

module.exports = rootBuilder;
