const fs = require('fs'), sharp = null; const im = n => `data:image/png;base64,${fs.readFileSync(`${__dirname}/obj/${n}.png`).toString('base64')}`;
const ob = (n, y = -520, s = .92) => `<image href="${im(n)}" x="${-540 * s}" y="${y}" width="${1080 * s}" height="${1180 * s}"/>`;
module.exports = { reel: 86, covers: [
 { v: 'M', glow: 'y', lines: [[['SONA 22 CARAT?']], [['SACH YA'], ['JHOOTH?', 'r']]], hero: () => ob('hm916', -580, 1), punch: ['5 SECOND MEIN CHECK', 'y'] },
 { v: 'A', glow: 'r', lines: [[['JAAN PEHCHAAN KA']], [['JEWELLER?', 'r']]], hero: () => ob('hmring', -560, 1), punch: ['PHIR BHI CHECK KARO', 'y'] },
 { v: 'B', glow: 'g', lines: [[['SONA KHAREEDNE SE']], [['PEHLE'], ['5 KAAM', 'g']]], hero: () => ob('hmring', -560, 1), punch: ['PAISA DENE SE PEHLE', 'y'] },
 { v: 'C', glow: 'y', lines: [[['916', 'y'], ['YA'], ['750?', 't']], [['₹20,000 KA FARAK']]], hero: () => ob('hm4', -580, 1), punch: ['APNA NUMBER DEKHO', 'g'] },
 { v: 'D', glow: 't', lines: [[['SONA ASLI HAI?']], [['TENSION MAT LO', 't']]], hero: () => ob('hmphone', -490, .92), punch: ['FREE APP SE CHECK', 'y'] },
 { v: 'E', glow: 'g', lines: [[['BHAROSA YA CHECK?']], [['BAS 5 STEP', 'g']]], hero: () => ob('hmphone', -490, .92), punch: ['SAB SAAF HO JAYEGA', 't'] },
 { v: 'F', glow: 'y', lines: [[['SONE PAR LIKHE']], [['YE 4 NUMBER', 'y']]], hero: () => ob('hm4', -580, 1), punch: ['KITNE PADH SAKTE HO?', 'g'] },
]};
