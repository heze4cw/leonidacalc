import fs from 'node:fs';
let bad = 0;
for (const f of ['src/i18n/lexicon.ts', 'src/i18n/content.ts']) {
  const s = fs.readFileSync(f, 'utf8');
  const re = /`([^`]*)`/g;
  let m;
  while ((m = re.exec(s))) {
    for (const line of m[1].trim().split('\n')) {
      const t = line.trim();
      if (!t || t.startsWith('#')) continue;
      const n = t.split('|').length;
      if (n !== 8 && n !== 9) { bad++; console.log(f, 'BAD', n, t.slice(0, 110)); }
    }
  }
}
console.log('Total bad rows:', bad);
if (bad) process.exit(1);
