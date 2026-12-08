// Cesare Stefanini, Professor of Robotics at MBZUAI: bio-inspired, insect-scale,
// soft and underwater robots. A head taller than the crew (professors get 20x30).
// Grey hair swept back (darker on top), an open light-grey blazer over a white shirt
// buttoned up to its high collar, charcoal trousers,
// brown shoes, and a yellow robot dog that trots along beside him.

const palette = {
  k: '#0f0f14', // outline
  h: '#7c7671', H: '#b9b4ae', d: '#4a4540', // grey hair, silver, eyebrows
  s: '#d9a17c', S: '#bd8461', // tanned skin, shade
  e: '#2e2420', // eyes
  m: '#b9705f', // mouth
  j: '#b4b8bf', J: '#8e939b', // light-grey blazer, lapels
  c: '#f4f4f5', C: '#cfd3da', // white shirt buttoned to the collar, its folds and buttons
  p: '#4a4f59', // charcoal trousers
  f: '#6b4226', // brown shoes
};

const body = [
  '.......kkkkkk.......',
  '.....kkhhhhhhkk.....',
  '....kHhhhhhhhhHk....',
  '....kHHhhhhhhHHk....',
  '....kHssssssssHk....',
  '....kHsddssddsHk....',
  '....kssssssssssk....',
  '...kSssessssessSk...',
  '...kSssssssssssSk...',
  '....kssssSSssssk....',
  '....kssmssssmssk....',
  '.....kssmmmmssk.....',
  '......kcssssck......',
  '...kkjjccccccjjkk...',
  '..kjjjJCccccCJjjjk..',
  '.kjjkjJccccccJjkjjk.',
  '.kjjkjjJcCccJjjkjjk.',
  '.kjjkjjJccccJjjkjjk.',
  '.kjjkjjJcCccJjjkjjk.',
  '.kjjkjjJccccJjjkjjk.',
  '.ksskjjJccccJjjkssk.',
  '..kkkjjJccccJjjkkk..',
  '....kppppppppppk....',
  '....kppppppppppk....',
  '....kppppkkppppk....',
  '....kppppkkppppk....',
];

const STAND = [...body,
  '....kppppkkppppk....',
  '....kffffkkffffk....',
  '...kfffffkkfffffk...',
  '...kkkkkk..kkkkkk...'];
const LEFT_UP = [...body,
  '....kffffkkppppk....',
  '...kfffffkkffffk....',
  '...kkkkkk.kfffffk...',
  '...........kkkkkk...'];
const RIGHT_UP = [...body,
  '....kppppkkffffk....',
  '....kffffkkfffffk...',
  '...kfffffk.kkkkkk...',
  '...kkkkkk...........'];

// A yellow quadruped robot dog facing right; the fx mirrors it. Built once so the painter can cache it.
const DOG_PAL = { k: '#0f0f14', y: '#facc15', g: '#374151', c: '#22d3ee' };
const dogTop = [
  '.kkkkkkk...',
  'kyyyyyyykkk',
  'kyykkkyyggc',
  'kyyyyyyykkk',
  '.kkkkkkk...',
];
const DOG_STAND = [...dogTop, '.gg...gg...', '.gg...gg...', '.kk...kk...'];
const DOG_RUN = [...dogTop, '.gg...gg...', 'g..g.g..g..', 'k..k.k..k..'];

export default {
  id: 'cesare',
  name: 'Cesare Stefanini',
  class: 'Supreme Overlord of All Robots',
  motto: 'Nature solved it first. We just build the robot.',
  realms: ['robotics'],
  stats: { BIOROBOTICS: 10, MICROROBOTS: 10, UNDERWATER: 9, PATENTS: 9, ESPRESSO: 10 },
  skills: ['Bio-inspired robotics', 'Microrobots', 'Underwater swarms', 'Medical robotics', 'Soft robots'],
  sprite: {
    palette,
    // Walking: legs stay straight and the feet lift in turn.
    frames: [STAND, LEFT_UP, STAND, RIGHT_UP],
  },

  fx(p, { x, y, flip, t, moving }) {
    // The robot dog. While he walks it trots behind him; while he stands it waits beside him,
    // its eye blinking, and now and then trots past his feet to the other side.
    const L = x - 8, R = x + 17, dy = y + 22;
    let gx, faceLeft, run;
    if (moving) { gx = flip ? R : L; faceLeft = flip; run = true; }
    else {
      const c = t % 13;
      if (c < 5) { gx = L; faceLeft = false; run = false; }
      else if (c < 6.5) { gx = L + (R - L) * (c - 5) / 1.5; faceLeft = false; run = true; }
      else if (c < 11.5) { gx = R; faceLeft = true; run = false; }
      else { gx = R - (R - L) * (c - 11.5) / 1.5; faceLeft = true; run = true; }
    }
    const stride = run && Math.floor(t * 10) % 2;
    p.alpha(0.25, () => p.rect(gx + 1, dy + 8, 9, 1, '#000000'));
    p.pattern(stride ? DOG_RUN : DOG_STAND, DOG_PAL, gx, dy - (stride ? 1 : 0), { flip: faceLeft });
    p.px(Math.round(gx) + (faceLeft ? 0 : 10), dy + 2 - (stride ? 1 : 0), Math.floor(t * 2) % 2 ? '#22d3ee' : '#a5f3fc');
  },
};
