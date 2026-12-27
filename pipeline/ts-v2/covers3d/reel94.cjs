const fs = require('fs'); const im = n => `data:image/png;base64,${fs.readFileSync(`${__dirname}/obj/${n}.png`).toString('base64')}`;
const ob = (n, y = -520, s = .96) => `<image href="${im(n)}" x="${-540 * s}" y="${y}" width="${1080 * s}" height="${1180 * s}"/>`;
module.exports = { reel: 94, covers: [
 { v: 'M', glow: 'g', lines: [[['FRAUD HUA?']], [['PAISA WAPAS?', 'y']]], hero: () => ob('rfback', -560, 1.0), punch: ['RBI KA NAYA NIYAM', 'g'] },
 { v: 'A', glow: 'y', lines: [[['RBI KA RULE']], [['₹25,000 TAK', 'g']]], hero: () => ob('rfphone', -560, 1.0), punch: ['BAHUT KAM LOG JAANTE HAIN', 'y'] },
 { v: 'B', glow: 'r', lines: [[['₹40,000 GAYE']], [['MILENGE KITNE?', 'r']]], hero: () => ob('rfcalc', -590, 1.0), punch: ['HISAAB DEKHO', 'g'] },
 { v: 'C', glow: 'r', lines: [[['FRAUD KE BAAD']], [['SIRF 5 DIN', 'r']]], hero: () => ob('rffive', -560, 1.0), punch: ['5 KAAM TURANT', 'y'] },
]};
