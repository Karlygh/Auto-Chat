const fs = require('fs');
const data = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const lines = [];
for (const page of data.Pages) {
  lines.push(`\n===== PÁGINA ${page.Number} =====`);
  const rows = {};
  for (const t of page.Texts) {
    const y = Math.round(t.y * 10) / 10;
    const text = t.R.map((r) => {
      try { return decodeURIComponent(r.T); } catch { return r.T; }
    }).join('');
    (rows[y] ||= []).push({ x: t.x, text });
  }
  for (const y of Object.keys(rows).sort((a, b) => a - b)) {
    lines.push(rows[y].sort((a, b) => a.x - b.x).map((c) => c.text).join(' '));
  }
}
fs.writeFileSync(process.argv[3], lines.join('\n'), 'utf8');
console.log('OK', lines.length, 'lines');