// External public bot server intentionally disabled.
const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, '..', 'public', 'config.js');
fs.writeFileSync(file, "// External public bot server disconnected.\\nwindow.SIGMA_API = '';\\n");
console.log('[build-config] External API disabled; servers will remain offline.');
