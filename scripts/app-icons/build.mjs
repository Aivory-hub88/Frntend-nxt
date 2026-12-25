// Draws the app icons for the site. Suite, Mail, Calendar, Sheet and Paper
// keep the exact shapes and colours of the icons in those apps and only gain
// light and shadow. Cervo keeps its colours; its curl is smoothed and it has
// a new face. The other products had no icon yet and are drawn from scratch.
//
//   node scripts/app-icons/build.mjs               writes the SVGs to public/app-icons
//   node scripts/app-icons/build.mjs --png <dir>   also writes 1024px PNGs with
//                                                  square corners, as the App Store
//                                                  and Play Store expect
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, '../../public/app-icons');

// Drawing rules, taken from the Mail and Suite icons: a deep diagonal colour, and
// on it one large object cut from white paper that runs off the edge, is folded
// or stacked, and drops a soft shadow on the colour behind it.
// One colour per product, so that no two of these tiles look alike.
const RED = ['#fa4b38', '#b80a14'];
const SKY = ['#38c0f8', '#0873c8'];
const AMBER = ['#ffc933', '#ee9200'];
const ORANGE = ['#ff8a2a', '#ea4300'];
const OBSIDIAN = ['#343b52', '#0c0e16'];
const VIOLET = ['#a65cf2', '#5b1cb5'];
const ROSE = ['#ff5f93', '#c30f56'];
const NAVY = ['#2c5fd6', '#0c2270'];
const LEAF = ['#a8d63c', '#4c9410'];
const INDIGO = ['#7d84f7', '#3d33cf'];

const line = (width, color) =>
  `fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"`;

// One raised sheet: a darker edge below for thickness, a tight and a wide
// shadow, a surface that falls off from light to shade, and a lit rim.
// `shape` is markup without a fill. The id only has to be unique per icon.
const PAPER = { fill: 'url(#paper)', edge: '#a6acc6' };
const sheet = (id, shape, { fill, edge } = PAPER, over = '') =>
  `<g filter="url(#ambient)"><g fill="${edge}" filter="url(#contact)" transform="translate(0 13)">${shape}</g></g>` +
  `<g fill="${fill}">${shape}</g><g fill="url(#falloff)">${shape}</g>` +
  `<clipPath id="${id}">${shape}</clipPath><g clip-path="url(#${id})">${over}<g fill="none" stroke="url(#rim)" stroke-width="13">${shape}</g></g>`;

// The same for a line lying on the colour.
const cord = (d, width, top, edge) =>
  `<g filter="url(#ambient)"><path d="${d}" ${line(width, edge)} filter="url(#contact)" transform="translate(0 11)"/></g><path d="${d}" ${line(width, top)}/>`;

// Marks printed on paper, pressed in slightly.
const ink = (inner) => `<g filter="url(#press)">${inner}</g>`;

// Shade along the edge where a sheet lifts off the colour.
const lift = (x1, x2) =>
  `<linearGradient id="lift" gradientUnits="userSpaceOnUse" x1="${x1}" y1="0" x2="${x2}" y2="0"><stop stop-color="#7f87a8" stop-opacity="0"/><stop offset=".22" stop-color="#7f87a8" stop-opacity=".04"/><stop offset=".5" stop-color="#7f87a8" stop-opacity=".3"/><stop offset=".72" stop-color="#7f87a8" stop-opacity=".1"/><stop offset="1" stop-color="#7f87a8" stop-opacity="0"/></linearGradient>`;
const LIFT = '<rect width="1024" height="1024" fill="url(#lift)"/>';

// Four-armed spark with concave sides, split into eight facets.
const spark = (cx, cy, size) => {
  const at = (x, y) => `${(x * size).toFixed(1)} ${(y * size).toFixed(1)}`;
  const turns = [0, 90, 180, 270];
  const facets = turns.map((turn) => {
    const lit = turn === 0 || turn === 270;
    return `<g transform="rotate(${turn})"><path d="M0 0L${at(0, -1)}Q${at(0.07, -0.57)} ${at(0.32, -0.32)}Z" fill="url(#${lit ? 'facetB' : 'facetD'})"/><path d="M0 0L${at(0.32, -0.32)}Q${at(0.57, -0.07)} ${at(1, 0)}Z" fill="url(#${lit ? 'facetA' : 'facetC'})"/></g>`;
  });
  const outline = turns
    .map((turn) => `<path transform="rotate(${turn})" d="M0 0L${at(0, -1)}Q${at(0.07, -0.57)} ${at(0.32, -0.32)}Q${at(0.57, -0.07)} ${at(1, 0)}Z"/>`)
    .join('');
  return `<g transform="translate(${cx} ${cy})"><g filter="url(#ambient)"><g fill="#8f96b6" filter="url(#contact)" transform="translate(0 ${(size * 0.034).toFixed(1)})">${outline}</g></g>${facets.join('')}</g>`;
};

const PIECE = 'M1084 -60V1084H540V668C540 640 512 628 486 642A150 150 0 1 1 486 382C512 396 540 384 540 356V-60Z';
const PULSE = 'M-60 560H262L398 268L590 780L706 560H1084';
const layer = (y) =>
  `<path transform="translate(0 ${y})" d="M476 206Q512 188 548 206L902 380Q938 400 902 420L548 594Q512 612 476 594L122 420Q86 400 122 380Z"/>`;

// "PDF" as outlines (Manrope), since an SVG loaded as an image has no web fonts.
const TEXT_PDF = 'M267 788V592H350Q353 592 357 592Q362 592 366 593Q384 596 395 605Q406 614 411 627Q417 640 417 657Q417 673 411 687Q406 700 395 709Q384 718 366 720Q362 721 357 721Q352 722 350 722H304V788ZM304 687H348Q351 687 354 687Q358 686 361 686Q368 684 372 679Q376 674 378 668Q379 662 379 657Q379 651 378 646Q376 640 372 635Q368 630 361 628Q358 627 354 627Q351 627 348 627H304ZM444 788V592H507Q510 592 517 592Q524 592 531 593Q554 596 571 610Q587 623 596 644Q605 665 605 690Q605 715 596 736Q587 757 571 770Q554 784 531 787Q524 788 517 788Q510 788 507 788ZM482 753H507Q511 753 517 753Q524 753 529 752Q541 749 549 740Q558 730 561 717Q565 704 565 690Q565 675 561 662Q557 649 549 640Q541 631 529 628Q524 627 517 627Q511 627 507 627H482ZM637 788V592H757V629H674V671H741V709H674V788Z';

// Cervo's own gradients, read from the original 64-unit file.
const cervoSource = readFileSync(join(here, 'cervo-original.svg'), 'utf8');
const cervoGrid = 1024 / 60;
// The curl, redrawn as one flowing line: every join shares its tangent.
const cervoCurl =
  '<path d="M317 328C247 380 204 462 204 556C204 703 342 822 512 822S820 703 820 556S682 290 512 290C424 290 346 312 344 386C342 434 382 466 414 478C434 485 446 474 449 456C456 404 488 374 544 374C642 374 719 454 719 556S626 741 512 741C384 741 288 660 281 542C277 470 302 398 333 337C341 320 331 317 317 328Z"/>';
const cervoEye = (x) =>
  `<ellipse cx="${x}" cy="586" rx="56" ry="76" fill="url(#eye)"/><ellipse cx="${x + 18}" cy="554" rx="19" ry="23" fill="#fff"/><circle cx="${x - 20}" cy="624" r="9" fill="#fff" fill-opacity=".6"/>`;
const cervoDefs = cervoSource
  .slice(cervoSource.indexOf('</clipPath>') + 11, cervoSource.indexOf('</defs>'))
  .replace(/\s*\n\s*/g, '');

const ICONS = {
  // Existing ground; a rounded face bulges out of the curl, whose lock falls over
  // it. Keep the face pale with dark eyes: a dark round face with two pale
  // upright eyes is what the Grok Bot icon looks like.
  cervo: {
    tile: ['#ff6fa8', '#5a7dff'],
    dark: '#4a1f9e',
    art: `<g transform="scale(${cervoGrid.toFixed(4)}) translate(-2 -2)">${['base', 'peach', 'blue'].map((id) => `<rect x="2" y="2" width="60" height="60" fill="url(#cervo-${id})"/>`).join('')}</g><g transform="translate(512 512) scale(1.2) translate(-512 -556)">
<g filter="url(#ambient)"><g fill="#8f7fdc" filter="url(#contact)">${cervoCurl}</g></g><ellipse cx="504" cy="560" rx="258" ry="222" fill="url(#face)"/><ellipse cx="504" cy="560" rx="258" ry="222" fill="url(#bounce)"/><ellipse cx="578" cy="432" rx="84" ry="26" transform="rotate(17 578 432)" fill="#fff" fill-opacity=".4" filter="url(#soft)"/>
${cervoEye(434)}${cervoEye(602)}
<g clip-path="url(#head)"><g fill="#4a1f9e" fill-opacity=".42" filter="url(#fall)" transform="translate(3 14)">${cervoCurl}</g></g>
<g fill="#fff">${cervoCurl}</g></g>`,
    defs: `${cervoDefs}${ramp('eye', ['#2a1a66', '#5b3fd6'], 'x1="0" y1="0" x2="0" y2="1"')}
<clipPath id="head"><ellipse cx="504" cy="560" rx="258" ry="222"/></clipPath><radialGradient id="face" gradientUnits="userSpaceOnUse" cx="500" cy="570" r="235" fx="480" fy="470"><stop stop-color="#fff3f8"/><stop offset=".35" stop-color="#fbd6ec"/><stop offset=".7" stop-color="#dcb6fb"/><stop offset=".92" stop-color="#a583f0"/><stop offset="1" stop-color="#8a69e4"/></radialGradient>
<radialGradient id="bounce" gradientUnits="userSpaceOnUse" cx="520" cy="770" r="190"><stop stop-color="#b9d0ff" stop-opacity=".85"/><stop offset="1" stop-color="#b9d0ff" stop-opacity="0"/></radialGradient>
<filter id="soft" x="-50%" y="-100%" width="200%" height="300%"><feGaussianBlur stdDeviation="13"/></filter><filter id="fall" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="13"/></filter>`,
  },
  // Existing shape: rounded green square with a cell grid.
  sheet: {
    tile: ['#34d399', '#0f766e'],
    art: cord('M199 370H825M199 654H825M427 199V825', 85, '#ffffff', '#a3c9bf'),
  },
  // Existing shape: page with a cut corner and two lines. No tile behind it.
  paper: {
    tile: ['#818cf8', '#4f46e5'],
    free: true,
    art: `${sheet('page', '<path d="M249 26H669L906 262V866A131 131 0 0 1 774 997H249A131 131 0 0 1 118 866V157A131 131 0 0 1 249 26Z"/>', { fill: 'url(#tile)', edge: '#342bb0' })}${cord('M328 472H748M328 682H617', 84, '#ffffff', '#b4b6ee')}`,
  },
  // Existing shape: blue day card with a pale tab behind its top edge.
  calendar: {
    tile: ['#8b9bff', '#286cff'],
    free: true,
    art: `${sheet('tab', '<rect x="114" y="0" width="796" height="400" rx="142"/>', { fill: '#cde6ff', edge: '#8db9ea' })}${sheet('card', '<rect y="142" width="1024" height="882" rx="284"/>', { fill: 'url(#card)', edge: '#1748bd' })}<text x="512" y="762" text-anchor="middle" font-size="484" font-weight="600" font-family="system-ui, -apple-system, sans-serif" fill="#fff" filter="url(#contact)">31</text>`,
    defs: '<linearGradient id="card" gradientUnits="userSpaceOnUse" x1="57" y1="57" x2="967" y2="1024"><stop stop-color="#8b9bff"/><stop offset=".55" stop-color="#4f8bff"/><stop offset="1" stop-color="#286cff"/></linearGradient>',
  },
  // A page standing in the tile, its corner folded over.
  pdf: {
    tile: RED,
    art: `${sheet('page', '<path d="M176 1084V248A72 72 0 0 1 248 176H610L848 414V1084Z"/>')}${sheet('corner', '<path d="M610 176L848 414H670A60 60 0 0 1 610 354Z"/>', { fill: 'url(#fold)', edge: '#9aa1bd' })}${ink(`<path d="${TEXT_PDF}" fill="#d01c22"/>`)}`,
  },
  // Two people, one in front of the other.
  crm: {
    tile: SKY,
    art: [
      ['backBody', '<path d="M430 1084C430 780 548 600 716 600S1010 760 1010 1084Z"/>', { fill: 'url(#tint)', edge: '#2f8fcf' }],
      ['backHead', '<circle cx="716" cy="396" r="138"/>', { fill: 'url(#tint)', edge: '#2f8fcf' }],
      ['body', '<path d="M36 1084C36 790 190 622 404 622S772 790 772 1084Z"/>'],
      ['head', '<circle cx="404" cy="372" r="180"/>'],
    ].map((part) => sheet(...part)).join(''),
    tint: ['#c2ebff', '#62bff2'],
  },
  // The stacked layers Workspace has in the dashboard, as real sheets.
  workspace: {
    tile: AMBER,
    art:
      sheet('low', layer(262), { fill: 'url(#deep)', edge: '#b86a00' }) +
      sheet('mid', layer(112), { fill: 'url(#tint)', edge: '#d99a1c' }) +
      sheet('top', layer(-38)),
    tint: ['#fff0c0', '#ffd25a'],
    deep: ['#f9b62a', '#df8600'],
  },
  // Two steps running off opposite corners, joined by one path.
  workflows: {
    tile: ORANGE,
    art: `${cord('M380 266H652A108 108 0 0 1 760 374V660', 92, '#ffddb6', '#d98a4c')}${sheet('from', '<rect x="-120" y="-120" width="602" height="602" rx="132"/>')}${sheet('to', '<rect x="542" y="542" width="602" height="602" rx="132"/>')}${ink(`<path d="M166 262L242 338L366 200" ${line(66, '#ee5208')}/><path d="M728 736L798 806L728 876" ${line(66, '#ee5208')}/>`)}`,
  },
  // Where people talk to the AI and its agents: a speech sheet holding a prompt.
  console: {
    tile: OBSIDIAN,
    art: `${sheet('bubble', '<path d="M270 172H754A140 140 0 0 1 894 312V566A140 140 0 0 1 754 706H530L356 872C334 892 300 878 300 848V706H270A140 140 0 0 1 130 566V312A140 140 0 0 1 270 172Z"/>')}${ink(`<path d="M306 322L424 440L306 558" ${line(82, '#1b1e29')}/><path d="M530 558H700" ${line(82, '#ff6a0a')}/>`)}`,
  },
  // A spark folded from paper: each arm has a lit and a shaded side.
  aether: {
    tile: VIOLET,
    art: spark(466, 552, 400) + spark(792, 236, 150),
    defs: [['A', '#ffffff', '#f1f2f9'], ['B', '#e9ebf5', '#cfd4e4'], ['C', '#f3f4fa', '#d6dae8'], ['D', '#ccd1e2', '#a9b0cb']]
      .map(([id, a, b]) => ramp(`facet${id}`, [a, b]))
      .join(''),
  },
  // A report page; the reading runs across it and on over the colour.
  diagnostic: {
    tile: ROSE,
    art: `${cord(PULSE, 84, '#ffffff', '#d9a3b8')}${sheet('page', '<path d="M-60 -60H500V1084H-60Z"/>', PAPER, `${LIFT}${ink(`<path d="${PULSE}" ${line(84, '#e02766')}/>`)}`)}`,
    defs: lift(740, 260),
  },
  // A plan sheet with its corner turned up, carrying the dashboard's four tiles.
  blueprint: {
    tile: NAVY,
    art: `<path d="M205 0V1024M410 0V1024M614 0V1024M819 0V1024M0 205H1024M0 410H1024M0 614H1024M0 819H1024" stroke="#fff" stroke-opacity=".14" stroke-width="6"/>${[[460, 244], [676, 460], [460, 676], [244, 460]]
      .map(([x, y], n) => sheet(`t${n}`, `<rect x="${x - 86}" y="${y - 86}" width="172" height="172" rx="26" transform="rotate(45 ${x} ${y})"/>`))
      .join('')}<path d="M1084 640V1084H640Z" fill="#071340"/>${sheet('curl', '<path d="M1040 640L640 1040V726A86 86 0 0 1 726 640Z"/>', { fill: 'url(#fold)', edge: '#8f96b4' })}`,
  },
  // Three phases, entering on the left and leaving on the right.
  roadmap: {
    tile: LEAF,
    art: [[-140, 176, 632], [230, 418, 564], [532, 660, 632]]
      .map(([x, y, w], n) => sheet(`p${n}`, `<rect x="${x}" y="${y}" width="${w}" height="188" rx="60"/>`))
      .join(''),
  },
  // Two halves that lock together.
  integrations: {
    tile: INDIGO,
    art: sheet('piece', `<path d="${PIECE}"/>`, PAPER, LIFT),
    defs: lift(260, 840),
  },
};

function ramp(id, [from, to], dir = 'x1="0" y1="0" x2="1" y2="1"') {
  return `<linearGradient id="${id}" ${dir}><stop stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient>`;
}

// Shadows take the hue of the tile they fall on.
const darken = (hex, k) =>
  `#${[1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('')}`;

const shadow = (id, dx, dy, blur, colour, opacity) =>
  `<filter id="${id}" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="${dx}" dy="${dy}" stdDeviation="${blur}" flood-color="${colour}" flood-opacity="${opacity}"/></filter>`;

const colour = ({ tile, tint, deep, free, dark = darken(tile[1], 0.36), defs = '', art }) => {
  return `<defs>${ramp('tile', tile)}${ramp('paper', ['#ffffff', '#d3d7e4'], 'gradientUnits="userSpaceOnUse" x1="300" y1="100" x2="640" y2="1000"')}${ramp('fold', ['#aeb4ca', '#fbfbfd'], 'x1="1" y1="0" x2=".1" y2=".9"')}${tint ? ramp('tint', tint) : ''}${deep ? ramp('deep', deep) : ''}
<linearGradient id="falloff" x1=".1" y1="0" x2=".9" y2="1"><stop stop-color="#fff" stop-opacity="${free ? 0.12 : 0.35}"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="${dark}" stop-opacity=".13"/></linearGradient>
<linearGradient id="rim" x1=".2" y1="0" x2=".8" y2="1"><stop stop-color="#fff"/><stop offset=".55" stop-color="#fff" stop-opacity=".65"/><stop offset="1" stop-color="#fff" stop-opacity=".2"/></linearGradient>
${free ? shadow('ambient', 0, 16, 15, dark, 0.4) : shadow('ambient', -14, 28, 34, dark, 0.55)}${shadow('contact', -3, 7, 8, dark, 0.55)}${shadow('press', 0, 5, 1, '#ffffff', 0.85)}${defs}</defs>${free ? `<g transform="translate(51 30) scale(.9)">${art}</g>` : `<rect width="1024" height="1024" fill="url(#tile)"/>${art}`}`;
};

const wrap = (inner) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">${inner}</svg>\n`;

// Mail and Suite carry the sculpted A as a bitmap, so they are lit in place and
// exported as small WebP files.
const patch = (svg, edits) =>
  edits.reduce((out, [from, to]) => {
    if (!out.includes(from)) throw new Error(`Original icon changed, cannot find: ${from}`);
    return out.replace(from, to);
  }, svg);

const mail = patch(readFileSync(join(here, '../../public/integrations/icons/aivory-mail.svg'), 'utf8'), [
  ['viewBox="0 0 512 512"', 'viewBox="-16 -8 544 544"'],
  ['</defs>', `${shadow('out', 0, 9, 9, '#090b12', 0.34)}${shadow('up', 0, -5, 9, '#5a1500', 0.6)}${shadow('fold', -4, -2, 9, '#05060b', 0.75)}${shadow('mark', 0, 5, 5, '#000000', 0.65)}
    <linearGradient id="pleat"><stop stop-color="#7a1d00" stop-opacity=".42"/><stop offset="1" stop-color="#7a1d00" stop-opacity="0"/></linearGradient>
    <linearGradient id="foot" x1="0" y1="0" x2="0" y2="1"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></linearGradient></defs><g filter="url(#out)">`],
  ['fill="url(#flapSheen)" />', 'fill="url(#flapSheen)" /><rect x="176" y="0" width="26" height="350" fill="url(#pleat)"/><rect x="336" y="0" width="26" height="350" fill="url(#pleat)"/><path d="M12 178Q12 148 38 132L232 16Q256 2 280 16L474 132Q500 148 500 178" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="7"/>'],
  ['<g clip-path="url(#envelopeBodyClip)">', '<g filter="url(#up)"><g clip-path="url(#envelopeBodyClip)">'],
  ['<path d="M 500 178 L 256 326 L 12 474 L 12 512 L 500 512 Z" fill="url(#bodyGrad)" />', '<rect x="12" y="130" width="488" height="376" fill="url(#foot)"/><path d="M 500 178 L 256 326 L 12 474 L 12 512 L 500 512 Z" fill="url(#bodyGrad)" filter="url(#fold)"/>'],
  ['fill="url(#bodySheen)" />\n  </g>', 'fill="url(#bodySheen)" /><path d="M12 178L256 326" stroke="#fff" stroke-opacity=".34" stroke-width="5"/><path d="M12 474L500 178" stroke="#aab6e0" stroke-opacity=".5" stroke-width="5"/></g></g>'],
  ['<image', '<image filter="url(#mark)"'],
  ['</svg>', '</g></svg>'],
]);

const suite = patch(readFileSync(join(here, 'suite-original.svg'), 'utf8'), [
  ['viewBox="0 0 512 512" width="512" height="512"', 'viewBox="12 14 488 488" width="1024" height="1024"'],
  ['</defs>', `${shadow('cover', 7, 5, 9, '#000000', 0.6)}
    <linearGradient id="gutter"><stop stop-color="#000" stop-opacity=".45"/><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>
    <linearGradient id="edgeLight" x1="0" y1="0" x2=".7" y2="1"><stop stop-color="#fff" stop-opacity=".6"/><stop offset=".4" stop-color="#fff" stop-opacity=".14"/><stop offset="1" stop-color="#fff" stop-opacity=".05"/></linearGradient></defs>`],
  ['<!-- Narrower White Paper Sheet', '<rect x="406" y="62" width="48" height="388" fill="url(#gutter)"/><!-- Narrower White Paper Sheet'],
  ['rx="88" fill="url(#folderFrontGrad)" />', 'rx="88" fill="url(#folderFrontGrad)" filter="url(#cover)"/>'],
  ['rx="88" fill="url(#frontSoftGlow)" />', 'rx="88" fill="url(#frontSoftGlow)" /><rect x="38" y="38" width="350" height="436" rx="86" fill="none" stroke="url(#edgeLight)" stroke-width="4"/>'],
]);

const bodies = Object.entries(ICONS).map(([name, icon]) => [name, colour(icon), icon.free]);

mkdirSync(outDir, { recursive: true });
for (const [name, body, free] of bodies) {
  if (free) {
    writeFileSync(join(outDir, `${name}.svg`), wrap(body));
    continue;
  }
  // Same corner as the Sheet icon, with a hairline so that paper running off the
  // edge keeps its outline on a white page.
  const masked = `<clipPath id="mask"><rect width="1024" height="1024" rx="256"/></clipPath><g clip-path="url(#mask)">${body}<rect width="1024" height="1024" rx="256" fill="none" stroke="#0b1030" stroke-opacity=".14" stroke-width="14"/></g>`;
  writeFileSync(join(outDir, `${name}.svg`), wrap(masked));
}

for (const [name, svg] of Object.entries({ mail, suite })) {
  await sharp(Buffer.from(svg), { density: 144 }).resize(256, 256).webp({ quality: 94 }).toFile(join(outDir, `${name}.webp`));
}

const pngFlag = process.argv.indexOf('--png');
if (pngFlag > 0) {
  const pngDir = process.argv[pngFlag + 1];
  mkdirSync(pngDir, { recursive: true });
  for (const [name, body, free] of bodies) {
    if (free) continue; // not a square icon
    await sharp(Buffer.from(wrap(body))).removeAlpha().png().toFile(join(pngDir, `${name}-1024.png`));
  }
}
