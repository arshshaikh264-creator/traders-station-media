const fs = require('fs'); const im = n => `data:image/png;base64,${fs.readFileSync(`${__dirname}/obj/${n}.png`).toString('base64')}`;
const ob = (n, y = -520, s = .96) => `<image href="${im(n)}" x="${-540 * s}" y="${y}" width="${1080 * s}" height="${1180 * s}"/>`;
module.exports = { reel: 105, covers: [
 { v: 'M', glow: 'g', lines: [[['PAISE KE']], [['6 RULES', 'y']]], hero: () => ob('prbook', -500, .94), punch: ['SCHOOL NE NAHI SIKHAYE', 'g'] },
 { v: 'A', glow: 'r', lines: [[['20 TAREEKH']], [['SALARY KHATAM', 'r']]], hero: () => ob('prtwenty', -500, .94), punch: ['6 RULES SEEKHO', 'y'] },
 { v: 'B', glow: 'g', lines: [[['UPI KA']], [['CHHUPA KHARCHA', 'y']]], hero: () => ob('prscan', -500, .94), punch: ['5 MINUTE KA HISAAB', 'g'] },
 { v: 'C', glow: 'r', lines: [[['UDHAAR SE PEHLE']], [['1 SAWAAL', 'y']]], hero: () => ob('prloan', -500, .94), punch: ['KAL PAKKA?', 'r'] },
]};
