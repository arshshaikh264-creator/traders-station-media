const fs = require('fs'); const im = n => `data:image/png;base64,${fs.readFileSync(`${__dirname}/obj/${n}.png`).toString('base64')}`;
const ob = (n, y = -520, s = .96) => `<image href="${im(n)}" x="${-540 * s}" y="${y}" width="${1080 * s}" height="${1180 * s}"/>`;
module.exports = { reel: 95, covers: [
 { v: 'M', glow: 'r', lines: [[['YE APK FILE']], [['FARZI HAI?', 'r']]], hero: () => ob('apfile', -560, 1.0), punch: ['ASLI APP YAHAN HAI', 'y'] },
 { v: 'A', glow: 'g', lines: [[['SARKAR KA']], [['APP STORE', 'g']]], hero: () => ob('apstore', -560, 1.0), punch: ['PLAY STORE PAR NAHI', 'y'] },
 { v: 'B', glow: 'r', lines: [[['EK FILE KHOLI']], [['PAISE GAYAB', 'r']]], hero: () => ob('apapk', -560, 1.0), punch: ['3 NISHANI PEHCHANO', 'y'] },
 { v: 'C', glow: 'y', lines: [[['2,100+ APPS']], [['EK HI JAGAH', 'y']]], hero: () => ob('apfive', -560, 1.0), punch: ['5 SABSE KAAM KI', 'g'] },
]};
