const fs = require('fs'); const im = n => `data:image/png;base64,${fs.readFileSync(`${__dirname}/obj/${n}.png`).toString('base64')}`;
const ob = (n, y = -520, s = .96) => `<image href="${im(n)}" x="${-540 * s}" y="${y}" width="${1080 * s}" height="${1180 * s}"/>`;
module.exports = { reel: 99, covers: [
 { v: 'M', glow: 'g', lines: [[['128 IPO AAYE']], [['PAISA BANA?', 'y']]], hero: () => ob('ircard', -560, 1.0), punch: ['2026 KA REPORT CARD', 'g'] },
 { v: 'A', glow: 'r', lines: [[['HAR TEESRA IPO']], [['NEECHE HAI', 'r']]], hero: () => ob('irthird', -560, 1.0), punch: ['TUMHARE WALA BHI?', 'y'] },
 { v: 'B', glow: 'r', lines: [[['LISTING PAR']], [['KHAREEDA?', 'r']]], hero: () => ob('irtwo', -560, 1.0), punch: ['YE NUMBER DEKHO', 'y'] },
 { v: 'C', glow: 'g', lines: [[['SABSE ZYADA']], [['KISNE LAGAYA?', 'y']]], hero: () => ob('irretail', -560, 1.0), punch: ['IPO 2026 KA SACH', 'g'] },
]};
