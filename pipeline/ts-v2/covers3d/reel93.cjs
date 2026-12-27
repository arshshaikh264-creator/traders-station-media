const fs = require('fs'); const im = n => `data:image/png;base64,${fs.readFileSync(`${__dirname}/obj/${n}.png`).toString('base64')}`;
const ob = (n, y = -520, s = .96) => `<image href="${im(n)}" x="${-540 * s}" y="${y}" width="${1080 * s}" height="${1180 * s}"/>`;
module.exports = { reel: 93, covers: [
 { v: 'M', glow: 'y', lines: [[['70% OFF KA KHEL']], [['1 JAN SE KHATAM?', 'y']]], hero: () => ob('shgavel', -500, .84), punch: ['4 NAYE NIYAM', 'g'] },
 { v: 'A', glow: 'r', lines: [[['₹1,600 KA JOOTA']], [['₹5,000 KA?', 'r']]], hero: () => ob('shjump', -590, 1.0), punch: ['SALE SE PEHLE', 'y'] },
 { v: 'B', glow: 'g', lines: [[['70% OFF?']], [['ASLI MEIN 6%', 'y']]], hero: () => ob('shsix', -590, 1.0), punch: ['HISAAB DEKHO', 'g'] },
 { v: 'C', glow: 'r', lines: [[['ORDER KHARAB?', 'r']], [['1915', 'y'], ['YAAD RAKHO']]], hero: () => ob('sh1915', -560, 1), punch: ['3 STEP', 'g'] },
]};
