// Projetos do portfólio (sites conceito, negócios fictícios). Os sites e as telas ficam
// no repositório bari-portfolio, publicado na Vercel.
const SHOTS = 'https://bari-portfolio-zeta.vercel.app/shots'
const p = (id, name, kind, desc, url, lead, bullets) => ({ id, name, kind, desc, url, lead, bullets, shots: [1, 2, 3, 4, 5].map(n => `${SHOTS}/${id}/0${n}.jpg`) })
export const projects = [
  p('arch-and-lash-studio', 'Arch & Lash Studio', 'Lash & brow studio · Arlington, VA',
    'A lash and brow site where each style redraws on screen, so clients see the look before they book.',
    'https://arch-and-lash-studio.vercel.app', 'See the look first. Then book it.',
    ['Every lash and brow style previewed live', 'Story-style gallery of looks', 'App-like booking with open times']),
  p('petal-and-polish', 'Petal & Polish', 'Nail studio · Raleigh',
    'A nail studio site with a filterable inspo board and a booking flow that ends in a confirmed set.',
    'https://petal-and-polish-tau.vercel.app', 'From inspo to booked, in a few taps.',
    ['Filterable nail inspo gallery', 'Clear price cards for every service', 'Online booking and gift cards']),
  p('honey-oak-hair-studio', 'Honey & Oak', 'Hair salon · Charlotte',
    'A salon site that puts the whole stylist team in the spotlight, with prices by stylist level.',
    'https://honey-oak-hair-studio.vercel.app', 'Clients book the stylist, not just the time slot.',
    ['Book with a specific stylist', 'Prices by stylist level', 'First-visit guide, FAQ and hours']),
  p('lumi-skin-studio', 'Lumi Skin Studio', 'Skin studio · Miami',
    'A calm skincare site that shows results as you scroll, from day one to week eight.',
    null, 'A site that shows the glow, not just promises it.',
    ['Week-by-week results on scroll', '2-question quiz to the right facial', 'Treatments and prices in one place']),
  p('sugar-saltwater-bakeshop', 'Sugar & Saltwater', 'Bakery · Tampa',
    'A cake shop site where clients pick the occasion, size and flavor before they ever send a DM.',
    'https://sugar-saltwater-bakeshop.vercel.app', 'A site that takes the order, not just the compliments.',
    ['Build-your-cake order flow', 'Starting prices up front', 'Pickup or delivery, chosen online']),
  p('wild-fern-florals', 'Wild Fern Florals', 'Flower shop · Tampa',
    'A flower shop site where the bouquet grows on screen as you pick a size, and the price follows.',
    'https://wild-fern-florals.vercel.app', 'A site that sells the bouquet, not just shows it.',
    ['Size picker with live pricing', 'ZIP check for same-day delivery', 'Order by 2pm, delivered today']),
]
