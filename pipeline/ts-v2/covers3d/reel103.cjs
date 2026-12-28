const fs = require('fs'); const im = n => `data:image/png;base64,${fs.readFileSync(`${__dirname}/obj/${n}.png`).toString('base64')}`;
const ob = (n, y = -520, s = .96) => `<image href="${im(n)}" x="${-540 * s}" y="${y}" width="${1080 * s}" height="${1180 * s}"/>`;
module.exports = { reel: 103, covers: [
 { v: 'M', glow: 'g', lines: [[['₹78,000']], [['SUBSIDY?', 'y']]], hero: () => ob('sghouse', -395, .84), punch: ['4 JAN KO KHULEGA', 'g'] },
 { v: 'A', glow: 'r', lines: [[['31 MARCH']], [['DEADLINE', 'r']]], hero: () => ob('sgdead', -500, .94), punch: ['₹78,000 GAYI?', 'y'] },
 { v: 'B', glow: 'g', lines: [[['SOLAR PAR']], [['KITNE RUPAYE?', 'y']]], hero: () => ob('sgmoney', -500, .94), punch: ['1, 2 YA 3 KILOWATT', 'g'] },
 { v: 'C', glow: 'r', lines: [[['7 DIN MEIN']], [['FORM BAND?', 'r']]], hero: () => ob('sgseven', -500, .94), punch: ['NAYE NIYAM', 'y'] },
]};
