const fs = require('fs'); const im = n => `data:image/png;base64,${fs.readFileSync(`${__dirname}/obj/${n}.png`).toString('base64')}`;
const ob = (n, y = -520, s = .96) => `<image href="${im(n)}" x="${-540 * s}" y="${y}" width="${1080 * s}" height="${1180 * s}"/>`;
module.exports = { reel: 102, covers: [
 { v: 'M', glow: 'r', lines: [[['LISTING KA']], [['PROFIT?', 'y']]], hero: () => ob('cnship', -500, .94), punch: ['PEHLE RHP DEKHO', 'g'] },
 { v: 'A', glow: 'r', lines: [[['SIRF GAIN']], [['DEKHA?', 'r']]], hero: () => ob('cncal', -500, .94), punch: ['30 DEC TAK KHULA', 'y'] },
 { v: 'B', glow: 'r', lines: [[['EK IPO']], [['₹2,59,200?', 'y']]], hero: () => ob('cnlots', -500, .94), punch: ['SME IPO KE NIYAM', 'g'] },
 { v: 'C', glow: 'g', lines: [[['RHP MEIN']], [['4 CHEEZEIN', 'y']]], hero: () => ob('cnsoft', -500, .94), punch: ['NAAM MAT DEKHO', 'r'] },
]};
