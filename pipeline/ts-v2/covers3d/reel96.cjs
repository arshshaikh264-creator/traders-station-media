const fs = require('fs'); const im = n => `data:image/png;base64,${fs.readFileSync(`${__dirname}/obj/${n}.png`).toString('base64')}`;
const ob = (n, y = -520, s = .92) => `<image href="${im(n)}" x="${-540 * s}" y="${y}" width="${1080 * s}" height="${1180 * s}"/>`;
module.exports = { reel: 96, covers: [
 { v: 'M', glow: 'g', lines: [[['HAZAARON']], [['TRADERS'], ['EK SAATH', 'g']]], hero: () => ob('joinb', -520, .96), punch: ['COMMENT: JOIN', 'y'] },
 { v: 'A', glow: 'r', lines: [[['LOSS HUA?']], [['CHUP', 'r'], ['MAT RAHO']]], hero: () => ob('hush', -520, .96), punch: ['GALTI REPEAT HOTI HAI', 'y'] },
 { v: 'B', glow: 'y', lines: [[['2 NAYE TRADER']], [['FARAK', 'y'], ['KAHAN?']]], hero: () => ob('duo', -520, .96), punch: ['6 MAHINE BAAD', 'g'] },
 { v: 'C', glow: 'r', lines: [[['TRADING GROUP']], [['MEIN'], ['YE 5 NAHI', 'r']]], hero: () => ob('notips', -520, .96), punch: ['TUMHARE MEIN KITNI?', 'y'] },
]};
