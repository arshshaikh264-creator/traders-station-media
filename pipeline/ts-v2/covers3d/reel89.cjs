const fs = require('fs'); const im = n => `data:image/png;base64,${fs.readFileSync(`${__dirname}/obj/${n}.png`).toString('base64')}`;
const ob = (n, y = -520, s = .96) => `<image href="${im(n)}" x="${-540 * s}" y="${y}" width="${1080 * s}" height="${1180 * s}"/>`;
module.exports = { reel: 89, covers: [
 { v: 'M', glow: 'g', lines: [[['WHATSAPP']], [['BAND'], ['HOGA?', 'r']]], hero: () => ob('wsim', -540, .98), punch: ['1 JANUARY SE NAYA NIYAM', 'y'] },
 { v: 'A', glow: 'r', lines: [[['SIM ALAG']], [['PHONE', 'y'], ['MEIN?']]], hero: () => ob('wsplit', -540, .98), punch: ['YE NIYAM AAPKE LIYE', 'g'] },
 { v: 'B', glow: 'y', lines: [[['SIM CHECK']], [['AAP'], ['KAUN SE?', 'y']]], hero: () => ob('w4', -560, 1), punch: ['1, 2, 3 YA 4', 'g'] },
 { v: 'C', glow: 'r', lines: [[['YE MESSAGE']], [['MAT', 'r'], ['KHOLNA!', 'r']]], hero: () => ob('wscam', -540, .98), punch: ['4 CHECK PEHLE KARO', 'y'] },
]};
