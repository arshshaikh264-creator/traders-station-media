const fs = require('fs'); const im = n => `data:image/png;base64,${fs.readFileSync(`${__dirname}/obj/${n}.png`).toString('base64')}`;
const ob = (n, y = -520, s = .96) => `<image href="${im(n)}" x="${-540 * s}" y="${y}" width="${1080 * s}" height="${1180 * s}"/>`;
module.exports = { reel: 97, covers: [
 { v: 'M', glow: 'r', lines: [[['3.63 CRORE']], [['GAAYAB', 'r']]], hero: () => ob('jpbank', -560, 1.0), punch: ['SIRF 17 MINUTE MEIN', 'y'] },
 { v: 'A', glow: 'g', lines: [[['TIJORI MAZBOOT']], [['PHIR CHORI?', 'y']]], hero: () => ob('jpvault', -560, 1.0), punch: ['HACKER KAISE GHUSA?', 'r'] },
 { v: 'B', glow: 'r', lines: [[['ACCOUNT']], [['KIRAAYE PAR?', 'r']]], hero: () => ob('jpmule', -560, 1.0), punch: ['MULE ACCOUNT KA JAAL', 'y'] },
 { v: 'C', glow: 'g', lines: [[['RBI KA']], [['CYBER ALERT', 'r']]], hero: () => ob('jprbi', -560, 1.0), punch: ['4 DARWAZE BAND KARO', 'g'] },
]};
