const fs = require('fs'), sharp = null; const im = n => `data:image/png;base64,${fs.readFileSync(`${__dirname}/obj/${n}.png`).toString('base64')}`;
const ob = (n, y = -520, s = .92) => `<image href="${im(n)}" x="${-540 * s}" y="${y}" width="${1080 * s}" height="${1180 * s}"/>`;
module.exports = { reel: 88, covers: [
 { v: 'M', glow: 'g', lines: [[['CHHOTE TRADERS']], [['KI'], ['COMMUNITY?', 'g']]], hero: () => ob('ccrew', -520, .96), punch: ['COMMENT MEIN JOIN', 'y'] },
 { v: 'A', glow: 'r', lines: [[['TRADING MEIN']], [['AKELE', 'r'], ['HO?']]], hero: () => ob('clonely', -530, .96), punch: ['GALTI KAUN BATAYEGA?', 'y'] },
 { v: 'B', glow: 'r', lines: [[['TRADING GROUP?']], [['PEHLE'], ['5 CHECK', 'r']]], hero: () => ob('cgflag', -540, .98), punch: ['JOIN SE PEHLE DEKHO', 'y'] },
 { v: 'C', glow: 'y', lines: [[['TRADE KE BAAD']], [['5 LINE', 'y'], ['LIKHO']]], hero: () => ob('cjournal', -540, .98), punch: ['APNI GALTI PAKDO', 'g'] },
]};
