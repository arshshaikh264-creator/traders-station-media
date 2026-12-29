const fs = require('fs'); const im = n => `data:image/png;base64,${fs.readFileSync(`${__dirname}/obj/${n}.png`).toString('base64')}`;
const ob = (n, y = -520, s = .96) => `<image href="${im(n)}" x="${-540 * s}" y="${y}" width="${1080 * s}" height="${1180 * s}"/>`;
module.exports = { reel: 107, covers: [
 { v: 'M', glow: 'g', lines: [[['MF KA PEHLA']], [['SAWAAL?', 'y']]], hero: () => ob('mfwhen', -500, .94), punch: ['PAISA KAB CHAHIYE', 'g'] },
 { v: 'A', glow: 'r', lines: [[['NO. 1 FUND']], [['GALAT KYUN?', 'r']]], hero: () => ob('mftrap', -500, .94), punch: ['PICHLA RETURN TRAP', 'y'] },
 { v: 'B', glow: 'r', lines: [[['38% GIRA']], [['61% CHAHIYE', 'g']]], hero: () => ob('mfsixty', -500, .94), punch: ['GIRAAVAT KA HISAAB', 'r'] },
 { v: 'C', glow: 'g', lines: [[['₹2 LAKH PROFIT']], [['TAX KITNA?', 'y']]], hero: () => ob('mftax', -500, .94), punch: ['65% KA KHEL', 'g'] },
]};
