const fs = require('fs'), sharp = null; const im = n => `data:image/png;base64,${fs.readFileSync(`${__dirname}/obj/${n}.png`).toString('base64')}`;
const ob = (n, y = -520, s = .92) => `<image href="${im(n)}" x="${-540 * s}" y="${y}" width="${1080 * s}" height="${1180 * s}"/>`;
module.exports = { reel: 87, covers: [
 { v: 'M', glow: 'g', lines: [[['TRADING']], [['ZERO SE', 'g']]], hero: () => ob('tsteps', -490, .94), punch: ['10 STEPS · 2027', 'y'] },
 { v: 'A', glow: 'y', lines: [[['MEHENGA COURSE']], [['ZAROORI HAI?', 'r']]], hero: () => ob('tsteps', -490, .94), punch: ['PEHLE YE 10 STEP DEKHO', 'g'] },
 { v: 'B', glow: 'y', lines: [[['NAYE TRADER HO?']], [['1% WALA RULE', 'y']]], hero: () => ob('tone', -590, 1), punch: ['ACCOUNT BACHAO', 'g'] },
 { v: 'C', glow: 'r', lines: [[['PAISA KYUN']], [['DOOBTA HAI?', 'r']]], hero: () => ob('tfall', -470, .92), punch: ['5 GALTIYAN', 'y'] },
 { v: 'D', glow: 't', lines: [[['TRADING MUSHKIL?']], [['BAS 10 STEP', 't']]], hero: () => ob('tup', -500, .95), punch: ['AARAM SE SEEKHO', 'y'] },
 { v: 'E', glow: 'g', lines: [[['KITNE SHARE']], [['KHAREEDEIN?', 'g']]], hero: () => ob('tup', -490, .95), punch: ['BAS EK FORMULA', 'y'] },
 { v: 'F', glow: 'r', lines: [[['TRADING KI'], ['5', 'r']], [['GALTIYAN', 'r']]], hero: () => ob('tfall', -470, .92), punch: ['AAPNE KITNI KI?', 'y'] },
]};
