const fs = require('fs'); const im = n => `data:image/png;base64,${fs.readFileSync(`${__dirname}/obj/${n}.png`).toString('base64')}`;
const ob = (n, y = -520, s = .96) => `<image href="${im(n)}" x="${-540 * s}" y="${y}" width="${1080 * s}" height="${1180 * s}"/>`;
module.exports = { reel: 100, covers: [
 { v: 'M', glow: 'r', lines: [[['SAARA PAISA']], [['EK JAGAH?', 'r']]], hero: () => ob('aaone', -560, 1.0), punch: ['YE AAM GALTI HAI', 'y'] },
 { v: 'A', glow: 'g', lines: [[['PAISA KITNE']], [['BUCKET MEIN?', 'y']]], hero: () => ob('aafour', -560, 1.0), punch: ['1, 2 YA CHAARON?', 'g'] },
 { v: 'B', glow: 'r', lines: [[['SHARES BADHE']], [['RISK BHI?', 'r']]], hero: () => ob('aarisk', -560, 1.0), punch: ['REBALANCING SEEKHO', 'g'] },
 { v: 'C', glow: 'r', lines: [[['MARKET 40%']], [['GIRE TOH?', 'r']]], hero: () => ob('aafall', -560, 1.0), punch: ['₹1 LAKH KA KYA HOGA', 'y'] },
]};
