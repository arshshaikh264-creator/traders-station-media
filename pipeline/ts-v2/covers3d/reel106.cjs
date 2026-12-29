const fs = require('fs'); const im = n => `data:image/png;base64,${fs.readFileSync(`${__dirname}/obj/${n}.png`).toString('base64')}`;
const ob = (n, y = -520, s = .96) => `<image href="${im(n)}" x="${-540 * s}" y="${y}" width="${1080 * s}" height="${1180 * s}"/>`;
module.exports = { reel: 106, covers: [
 { v: 'M', glow: 'r', lines: [[['EK FD TODI']], [['₹6,600 GAYAB', 'r']]], hero: () => ob('fdtorn', -500, .94), punch: ['FD LADDER BANAO', 'g'] },
 { v: 'A', glow: 'y', lines: [[['FD TOH SAFE?']], [['PAISA KYUN KATA', 'y']]], hero: () => ob('fdlock', -500, .94), punch: ['BACHNE KA TAREEKA', 'g'] },
 { v: 'B', glow: 'g', lines: [[['LAMBI FD']], [['KAM BYAJ?', 'y']]], hero: () => ob('fdrate', -500, .94), punch: ['SBI KE NAYE RATE', 'g'] },
 { v: 'C', glow: 'g', lines: [[['FD TODO MAT']], [['3 RAASTE', 'g']]], hero: () => ob('fdways', -500, .94), punch: ['PEHLE YE DEKHO', 'y'] },
]};
