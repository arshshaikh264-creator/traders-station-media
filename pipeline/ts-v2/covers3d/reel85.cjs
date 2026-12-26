const fs = require('fs'), sharp = null; const im = n => `data:image/png;base64,${fs.readFileSync(`${__dirname}/obj/${n}.png`).toString('base64')}`;
const ob = (n, y = -520, s = .92) => `<image href="${im(n)}" x="${-540 * s}" y="${y}" width="${1080 * s}" height="${1180 * s}"/>`;
const tg = (O, at, t, c, x, y, r = -4, z = 56) => at(x, y, 1, O.tag({ t, c, z }), r);
module.exports = { reel: 85, covers: [
 { v: 'M', glow: 'y', lines: [[['SONA'], ['₹1 LAKH', 'y']], [['KE NEECHE?']], { pill: 'BANKS NE TARGET KAATE', color: 'r' }], hero: () => ob('goldbank', -490), punch: ['POORA SACH', 'y'] },
 { v: 'A', glow: 'r', lines: [[['SONA AUR']], [['GIREGA?', 'r']]], hero: () => ob('goldfall', -495), punch: ['₹1 LAKH WALI KHABAR KA SACH', 'y'] },
 { v: 'B', glow: 'y', lines: [[['SONA KHAREEDNA']], [['HAI? RUKO!', 'r']]], hero: () => ob('goldring', -560, 1), punch: ['PEHLE 3 NUMBER DEKHO', 'g'] },
 { v: 'C', glow: 'y', lines: [[['SONA GIR RAHA']], [['BECHEIN YA', 'w'], ['RUKEIN?', 'y']]], hero: () => ob('goldone', -580, 1), punch: ['APNA CASE DHOONDO', 't'] },
 { v: 'D', glow: 't', lines: [[['SONA ₹1 LAKH?']], [['GHABRAO MAT', 't']]], hero: () => ob('goldone', -580, 1), punch: ['AARAM SE SAMJHO', 'y'] },
 { v: 'E', glow: 'g', lines: [[['SONA ₹1 LAKH?']], [['BAS 3 NUMBER', 'g']]], hero: () => ob('gold123', -560, 1), punch: ['SAB SAMAJH AAYEGA', 't'] },
 { v: 'F', glow: 'r', lines: [[['SONA'], ['30%', 'r'], ['GIRA']], [['AAP KAUNSE HO?', 'y']]], hero: () => ob('goldfall', -495), punch: ['5 MEIN SE EK AAP HO', 'g'] },
]};
