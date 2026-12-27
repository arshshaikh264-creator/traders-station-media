const fs = require('fs'); const im = n => `data:image/png;base64,${fs.readFileSync(`${__dirname}/obj/${n}.png`).toString('base64')}`;
const ob = (n, y = -520, s = .96) => `<image href="${im(n)}" x="${-540 * s}" y="${y}" width="${1080 * s}" height="${1180 * s}"/>`;
module.exports = { reel: 92, covers: [
 { v: 'M', glow: 'y', lines: [[['CHEQUE BHARNA']], [['NAHI AATA?', 'y']]], hero: () => ob('cqfill', -555, .95), punch: ['7 STEP MEIN SEEKHO', 'g'] },
 { v: 'A', glow: 'r', lines: [[['₹25,000 BANA', 'y']], [['₹1,25,000?', 'r']]], hero: () => ob('cqgap', -590, 1.04), punch: ['EK KHAALI JAGAH', 'y'] },
 { v: 'B', glow: 'r', lines: [[['PURAANI CHEQUE']], [['BOOK'], ['BEKAAR?', 'r']]], hero: () => ob('cqfake', -560, 1), punch: ['RBI NE KYA KAHA', 'y'] },
 { v: 'C', glow: 'r', lines: [[['CHEQUE BOUNCE?', 'y']], [['JAIL'], ['BHI?', 'r']]], hero: () => ob('cqjail', -560, 1), punch: ['15 DIN KA MAUKA', 'g'] },
]};
