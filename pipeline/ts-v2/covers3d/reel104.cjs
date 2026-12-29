const fs = require('fs'); const im = n => `data:image/png;base64,${fs.readFileSync(`${__dirname}/obj/${n}.png`).toString('base64')}`;
const ob = (n, y = -520, s = .96) => `<image href="${im(n)}" x="${-540 * s}" y="${y}" width="${1080 * s}" height="${1180 * s}"/>`;
module.exports = { reel: 104, covers: [
 { v: 'M', glow: 'g', lines: [[['₹14,820 PAR']], [['SIRF ₹780?', 'y']]], hero: () => ob('rcsack', -500, .94), punch: ['SHRIRAM FOOD IPO', 'g'] },
 { v: 'A', glow: 'r', lines: [[['CUSTOMERS UP']], [['PROFIT DOWN', 'r']]], hero: () => ob('rcfall', -500, .94), punch: ['SHRIRAM FOOD IPO', 'y'] },
 { v: 'B', glow: 'r', lines: [[['CHINA NE']], [['ROK DIYA', 'r']]], hero: () => ob('rcchina', -500, .94), punch: ['CHAWAL KA IPO', 'y'] },
 { v: 'C', glow: 'g', lines: [[['83% KAMAAI']], [['MILL SE NAHI', 'y']]], hero: () => ob('rcmill', -500, .94), punch: ['CHAWAL KA IPO', 'g'] },
]};
