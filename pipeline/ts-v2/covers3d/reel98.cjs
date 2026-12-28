const fs = require('fs'); const im = n => `data:image/png;base64,${fs.readFileSync(`${__dirname}/obj/${n}.png`).toString('base64')}`;
const ob = (n, y = -520, s = .96) => `<image href="${im(n)}" x="${-540 * s}" y="${y}" width="${1080 * s}" height="${1180 * s}"/>`;
module.exports = { reel: 98, covers: [
 { v: 'M', glow: 'g', lines: [[['POWER SECTOR']], [['KA IPO', 'y']]], hero: () => ob('oscable', -560, 1.0), punch: ['KAMAAI AUR KARZ DEKHO', 'g'] },
 { v: 'A', glow: 'g', lines: [[['6 MAHINE MEIN']], [['₹44 CRORE?', 'g']]], hero: () => ob('osbars', -560, 1.0), punch: ['POORE SAAL SE ZYADA', 'y'] },
 { v: 'B', glow: 'r', lines: [[['IPO SE PEHLE']], [['KARZ DEKHO', 'r']]], hero: () => ob('osdebt', -560, 1.0), punch: ['3 SAWAAL POOCHO', 'y'] },
 { v: 'C', glow: 'r', lines: [[['GMP GAAYAB?']], [['SEBI NE ROKA', 'r']]], hero: () => ob('osgmp', -560, 1.0), punch: ['AB 3 NUMBER DEKHO', 'g'] },
]};
