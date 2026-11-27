// Finds a local Chrome / Edge / Chromium for puppeteer-core (override with CHROME_PATH)
const fs = require('fs');
module.exports = function findChrome() {
  const c = [process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].filter(Boolean);
  const hit = c.find(p => { try { return fs.statSync(p).isFile(); } catch (e) { return false; } });
  if (!hit) throw new Error('Chrome not found — set CHROME_PATH');
  return hit;
};
