const fs = require('fs'); const im = n => `data:image/png;base64,${fs.readFileSync(`${__dirname}/obj/${n}.png`).toString('base64')}`;
const ob = (n, y = -520, s = .96) => `<image href="${im(n)}" x="${-540 * s}" y="${y}" width="${1080 * s}" height="${1180 * s}"/>`;
module.exports = { reel: 91, covers: [
 { v: 'M', glow: 'y', lines: [[['SONA SIRF']], [['DUKAAN SE?', 'y']]], hero: () => ob('g4way', -590, 1), punch: ['4 TAREEKE HAIN', 'g'] },
 { v: 'A', glow: 'r', lines: [[['DIGITAL GOLD?', 'y']], [['SEBI KI SUNO', 'r']]], hero: () => ob('gapp', -540, .98), punch: ['PEHLE YE JAAN LO', 'y'] },
 { v: 'B', glow: 'y', lines: [[['₹1 LAKH KA SONA', 'y']], [['BILL'], ['₹1.13 LAKH?', 'r']]], hero: () => ob('gbill', -540, .98), punch: ['KHARCHA JODO', 'g'] },
 { v: 'C', glow: 'g', lines: [[['SONA LENA HAI?', 'y']], [['PEHLE'], ['3 SAWAAL', 'g']]], hero: () => ob('g3q', -540, .98), punch: ['SAVE KAR LO', 'y'] },
]};
