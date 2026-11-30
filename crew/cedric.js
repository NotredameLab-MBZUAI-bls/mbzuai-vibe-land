// Cédric Notredame, the lab's PI. A head taller than the crew (the PI gets 20x30).
// Dark hair going grey at the sides, thin silver rectangular glasses, a black tee,
// beige trousers with a black belt, beige shoes,
// and in his right hand a mug of T-Coffee, steaming.

const palette = {
  k: '#0f0f14', // outline
  h: '#4b443e', H: '#97918a', // dark hair on top, grey at the sides
  s: '#eebd9e', S: '#d39b7c', u: '#e6b597', // skin, shade, stubble
  g: '#c3c9d1', l: '#f6dccb', e: '#5a3a28', // thin silver frames, lens, brown eyes
  m: '#b9786a', // mouth
  t: '#2a2a33', T: '#3a3a46', // black tee, hems
  b: '#cdb68b', L: '#111116', // beige trousers, black belt (silver buckle uses g)
  f: '#e3d3ad', // beige shoes
  w: '#f5f5f4', c: '#5a341b', R: '#b91c1c', // mug, coffee, the letter T
};

const body = [
  '.......kkkkkk.......',
  '.....kkhhhHhhkk.....',
  '....khhhHhhhhhhk....',
  '....kHhhhhhhhhHk....',
  '....kHssssssssHk....',
  '....kHshhsshhsHk....',
  '....kHgggssgggHk....',
  '...kSglelgglelgSk...',
  '...kSsgggssgggsSk...',
  '....kssssSSssssk....',
  '....ksssmwwmsssk....',
  '.....kssummussk.....',
  '......kkuuuukk......',
  '...kkttttSSttttkk...',
  '..kttttttttttttttk..',
  '.kttkttttttttttkttk.',
  '.kTTkttttttttttkTTk.',
  '.ksskttttttttttkssk.',
  '.ksskttttttttttkkkkk',
  '.ksskttttttttttkccck',
  '.kssktttttttttwkwwwk',
  '..kkkTTTTTTTTTwkRRRk',
  '....kLLLLggLLLLkwRwk',
  '....kbbbbbbbbbbkwRwk',
  '....kbbbbkkbbbbkkkkk',
  '....kbbbbkkbbbbk....',
];

const STAND = [...body,
  '....kbbbbkkbbbbk....',
  '....kffffkkffffk....',
  '...kfffffkkfffffk...',
  '...kkkkkk..kkkkkk...'];
const LEFT_UP = [...body,
  '....kffffkkbbbbk....',
  '...kfffffkkffffk....',
  '...kkkkkk.kfffffk...',
  '...........kkkkkk...'];
const RIGHT_UP = [...body,
  '....kbbbbkkffffk....',
  '....kffffkkfffffk...',
  '...kfffffk.kkkkkk...',
  '...kkkkkk...........'];

export default {
  id: 'cedric',
  name: 'Cédric Notredame',
  class: 'Archmage of Alignment',
  motto: 'Every good alignment starts with a T-Coffee.',
  realms: ['egp', 'hpp', 'robotics'],
  stats: { ALIGNMENT: 10, NEXTFLOW: 10, 'T-COFFEE': 10, MENTORING: 10, VISION: 10 },
  skills: ['T-Coffee', 'Nextflow', 'Multiple alignment', 'Negotiation'],
  sprite: {
    palette,
    // Walking: legs stay straight and the feet lift in turn.
    frames: [STAND, LEFT_UP, STAND, RIGHT_UP],
  },

  // Steam curling up from the mug (sprite columns 16-18, coffee on row 19).
  fx(p, { x, y, w, flip, t }) {
    const mx = flip ? x + w - 1 - 17 : x + 17;
    for (let i = 0; i < 3; i++) {
      const ph = (t * 0.6 + i / 3) % 1;
      const sx = mx + Math.round(Math.sin(ph * 6 + i * 2.1));
      p.alpha(0.65 * (1 - ph), () => p.px(sx, y + 17 - Math.round(ph * 9), '#e5e7eb'));
    }
  },
};
