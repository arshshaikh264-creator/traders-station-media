const fs = require('fs'); const im = n => `data:image/png;base64,${fs.readFileSync(`${__dirname}/obj/${n}.png`).toString('base64')}`;
const ob = (n, y = -520, s = .96) => `<image href="${im(n)}" x="${-540 * s}" y="${y}" width="${1080 * s}" height="${1180 * s}"/>`;
module.exports = { reel: 108, covers: [
 { v: 'M', glow: 'y', lines: [[['DUKAAN KE']], [['MONEY RULES', 'y']]], hero: () => ob('dkshop', -500, .94), punch: ['5 RULES, 18 SAAL MEIN', 'g'] },
 { v: 'A', glow: 'g', lines: [[['₹2,000 KI SALE']], [['BACHA ₹700', 'g']]], hero: () => ob('dkchai', -500, .94), punch: ['CHAI WALE KA HISAAB', 'y'] },
 { v: 'B', glow: 'r', lines: [[['NO COST EMI']], [['SACH MEIN ₹0?', 'r']]], hero: () => ob('dkemi', -500, .94), punch: ['CHHUPA KHARCHA', 'y'] },
 { v: 'C', glow: 'g', lines: [[['CTC ₹6 LAKH']], [['HAATH MEIN?', 'y']]], hero: () => ob('dkctc', -500, .94), punch: ['OFFER LETTER KA SACH', 'g'] },
]};
