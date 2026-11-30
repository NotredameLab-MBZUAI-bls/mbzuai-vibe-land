// Hannah: long dark-blonde hair with a copper glint, parted in the middle, a white tee,
// black trousers, grey sneakers, small gold earrings that catch the light,
// and a grey cat that follows her around.

// The cat, facing right; the fx mirrors it. Frames are built once so the painter can cache them.
const CAT_PAL = { k: '#14141c', c: '#9ca3af', y: '#a3e635', q: '#f9a8d4' };
const catTop = tailUp => [
  '.....k.k.',
  tailUp ? 'k...kckck' : '.k..kckck',
  'ckkkkccyk',
  'kcccccccq',
  'kccccccck',
];
const CAT_SIT = [...catTop(true), '.kk..kk..'];
const CAT_SWISH = [...catTop(false), '.kk..kk..'];
const CAT_RUN = [...catTop(true), 'k.k..k.k.'];

const palette = {
  k: '#14141c', // outline
  h: '#7a4e2d', H: '#a8653a', // dark-blonde hair, copper highlight
  s: '#f3d3ba', S: '#e2b89b', // skin, shade
  e: '#2a2a35', // eyes
  r: '#f2a99a', m: '#c9675e', // blush, lips
  g: '#f2c14e', // gold earrings
  w: '#f6f6f7', W: '#d5d8df', // white tee, shade
  p: '#262630', // black trousers
  n: '#9aa0ab', // grey sneakers
};

const body = [
  '.....kkkkkk.....',
  '....khhHHhhk....',
  '...khhHsshHhk...',
  '...khhsssshhk...',
  '..khhsssssshhk..',
  '..khhsesseshhk..',
  '..khHrssssrHhk..',
  '..khhssmmsshhk..',
  '..khgksssskghk..',
  '..khghkSSkhghk..',
  '..khhwwwwwwhhk..',
  '.kwhHwwwwwwHhwk.',
  '.kwkhwwwwwwhkwk.',
  '.kskhwwwwwwhksk.',
  '.kskHwwwwwwHksk.',
  '.kskWwwwwwwWksk.',
  '.kSkppppppppkSk.',
  '..kkppppppppkk..',
];

const STAND = [...body,
  '...kpppkkpppk...',
  '...kpppkkpppk...',
  '...kpppkkpppk...',
  '...knwnkknwnk...',
  '..knnnnkknnnnk..',
  '..kkkkk..kkkkk..'];
const LEFT_UP = [...body,
  '...kpppkkpppk...',
  '...kpppkkpppk...',
  '...knwnkkpppk...',
  '..knnnnkknwnk...',
  '..kkkkk.knnnnk..',
  '.........kkkkk..'];
const RIGHT_UP = [...body,
  '...kpppkkpppk...',
  '...kpppkkpppk...',
  '...kpppkknwnk...',
  '...knwnkknnnnk..',
  '..knnnnk.kkkkk..',
  '..kkkkk.........'];

export default {
  id: 'hannah',
  name: 'Hannah',
  class: 'Realm Hopper',
  motto: 'Robots, genomes, phenotypes: I go where the data goes.',
  realms: ['egp', 'hpp', 'robotics'],
  stats: { CURIOSITY: 9, PIPELINES: 7, TEAMWORK: 8, COFFEE: 6 },
  skills: ['Nextflow', 'Python', 'Genomics'],
  sprite: {
    palette,
    // Walking: legs stay straight and the feet lift in turn (stand, left up, stand, right up).
    frames: [STAND, LEFT_UP, STAND, RIGHT_UP],
  },

  fx(p, { x, y, flip, t, moving }) {
    // The earrings (sprite columns 4 and 11, rows 8-9) glint in turn every 4 seconds.
    const c = t % 4;
    const glint = c < 0.3 ? [x + 4, y + 9] : c > 2 && c < 2.3 ? [x + 11, y + 9] : null;
    if (glint) {
      const [gx, gy] = glint;
      p.px(gx, gy, '#ffffff');
      p.alpha(0.8, () => { for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) p.px(gx + dx, gy + dy, '#fff1b0'); });
    }
    // The grey cat. While Hannah walks it runs behind her; while she stands it sits,
    // swishes its tail, and now and then dashes past her feet to the other side.
    const L = x - 8, R = x + 15, cy = y + 18;
    let cx, faceLeft, run;
    if (moving) { cx = flip ? R : L; faceLeft = flip; run = true; }
    else {
      const c = t % 11;
      if (c < 4) { cx = L; faceLeft = false; run = false; }
      else if (c < 5.5) { cx = L + (R - L) * (c - 4) / 1.5; faceLeft = false; run = true; }
      else if (c < 9.5) { cx = R; faceLeft = true; run = false; }
      else { cx = R - (R - L) * (c - 9.5) / 1.5; faceLeft = true; run = true; }
    }
    const stride = Math.floor(t * 10) % 2;
    const frame = run ? (stride ? CAT_RUN : CAT_SIT) : (Math.floor(t * 1.5) % 3 ? CAT_SIT : CAT_SWISH);
    p.alpha(0.25, () => p.rect(cx + 1, cy + 6, 7, 1, '#000000'));
    p.pattern(frame, CAT_PAL, cx, cy - (run && stride ? 1 : 0), { flip: faceLeft });
  },
};