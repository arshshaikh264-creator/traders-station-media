const fs = require('fs'); const im = n => `data:image/png;base64,${fs.readFileSync(`${__dirname}/obj/${n}.png`).toString('base64')}`;
const ob = (n, y = -520, s = .96) => `<image href="${im(n)}" x="${-540 * s}" y="${y}" width="${1080 * s}" height="${1180 * s}"/>`;
module.exports = { reel: 90, covers: [
 { v: 'M', glow: 'y', lines: [[['BAHUT PAISA', 'y']], [['HAI NA?']]], hero: () => ob('xexp', -540, .98), punch: ['TOH EK KAAM KARO', 'g'] },
 { v: 'A', glow: 'r', lines: [[['SUBAH ROCKET', 'g']], [['PHIR'], ['DHADAAM', 'r']]], hero: () => ob('xcrash', -540, .98), punch: ['EXPIRY KA DIN', 'y'] },
 { v: 'B', glow: 'g', lines: [[['₹61 CR LOSS', 'r']], [['FARK NAHI?!']]], hero: () => ob('xtwo', -540, .98), punch: ['JANE STREET KA CASE', 'y'] },
 { v: 'C', glow: 'r', lines: [[['EXPIRY PE']], [['3 GALTI', 'r']]], hero: () => ob('x3', -540, .98), punch: ['BHOOLKAR BHI MAT KARNA', 'y'] },
]};
