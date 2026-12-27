// SVE ŠTO SE ČESTO MIJENJA JE U OVOM FAJLU: artikli, cijene, slike i tekstovi.
// Slike su u folderu public/slike. Da zamijeniš sliku, stavi novu pod istim imenom.

// Cijene igara u dinarima
export const cijene = { satBilijara: 420, partijaPikada: 60 };

// Izrada stranice: broj za poziv i kako se prikazuje na dnu
export const autor = { telefon: '+381600444111', prikaz: '+381 60 0444 111' };

// Meni: n = naziv, s = opis (može se izostaviti), en = [name, note], p = cijena u dinarima, img = slika, z = uvećanje, c = boja pozadine
export const menu = [
  { n: 'Kafa', en: 'Coffee', note: ['Hausbrandt kafa', 'Hausbrandt coffee'], icon: 'M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3v2.5M12.5 3v2.5M3 22h15', items: [
    { n: 'Espresso', en: ['Espresso'], p: 130, img: '/slike/espreso.webp' },
    { n: 'Produžena s mlijekom', s: 'Toplo ili hladno mlijeko', en: ['Long coffee with milk', 'Hot or cold milk'], p: 130, img: '/slike/makijato.webp' },
    { n: 'Macchiato', s: 'S mliječnom pjenom', en: ['Macchiato', 'With milk foam'], p: 130, img: '/slike/makijato.webp' },
    { n: 'Latte', s: 'Puno mlijeka', en: ['Latte', 'Plenty of milk'], p: 130, img: '/slike/late.webp' },
    { n: 'Cappuccino', s: 'S mlijekom i pjenom', en: ['Cappuccino', 'With milk and foam'], p: 140, img: '/slike/kapucino.webp' },
    { n: 'Nes kafa', en: ['Instant coffee'], p: 140, img: '/slike/nes.webp', c: '#283633' },
    { n: 'Hladna kafa', en: ['Iced coffee'], p: 140, img: '/slike/hladna.webp' }] },
  { n: 'Topli napici', k: 'Topli napici', en: 'Hot drinks', ken: 'Hot drinks', icon: 'M5 10h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 12h1.5a2.2 2.2 0 0 1 0 4.4H16M10.5 10v3.5M9 13.5h3v3H9zM8 3c-1 1.300 1 2.200 0 3.700M13 3c-1 1.300 1 2.200 0 3.700', items: [
    { n: 'Čaj', en: ['Tea'], p: 130, img: '/slike/caj.webp' },
    { n: 'Topla čokolada', en: ['Hot chocolate'], p: 150, img: '/slike/cokolada.webp' }] },
  { n: 'Gazirana pića', k: 'Gazirani', en: 'Soft drinks', ken: 'Sodas', icon: 'M10 2h4M10.500 2v5C10.500 9 8 10 8 13v7a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-7c0-3-2.500-4-2.500-6V2M8 13.500h8M8 18h8', items: [
    { n: 'Coca-Cola', en: ['Coca-Cola'], p: 200, img: '/slike/cola.webp' },
    { n: 'Fanta', en: ['Fanta'], p: 200, img: '/slike/fanta.webp' },
    { n: 'Fanta Tropical', en: ['Fanta Tropical'], p: 200, img: '/slike/tropical.webp', c: '#2f3b2b' },
    { n: 'Sprite', en: ['Sprite'], p: 200, img: '/slike/sprite.webp', c: '#263a30' },
    { n: 'Schweppes Tangerine', en: ['Schweppes Tangerine'], p: 200, img: '/slike/tangerine.webp' },
    { n: 'Schweppes Bitter Lemon', en: ['Schweppes Bitter Lemon'], p: 200, img: '/slike/bitter.webp' },
    { n: 'Schweppes Tonic', en: ['Schweppes Tonic'], p: 200, img: '/slike/tonic.webp' },
    { n: 'Cockta', s: 'Bez kofeina', en: ['Cockta', 'Caffeine free'], p: 200, img: '/slike/cockta.webp', c: '#2b3440' },
    { n: 'Limona', en: ['Limona'], p: 250, img: '/slike/limona.webp', c: '#303a28' }] },
  { n: 'Voćni sokovi', k: 'Negazirani', en: 'Fruit juices', ken: 'Juices', icon: 'M12 7.500c-2-1.600-7-1.300-7 5 0 5 3 9 5 9 1 0 1.300-.5 2-.5s1 .5 2 .5c2 0 5-4 5-9 0-6.300-5-6.600-7-5zM12 7.500c0-2.500 1-4.500 3.500-5.500', items: [
    { n: 'Bravo jagoda', en: ['Bravo strawberry'], p: 200, img: '/slike/jagoda.webp', c: '#2a3045' },
    { n: 'Bravo zelena jabuka', en: ['Bravo green apple'], p: 200, img: '/slike/zelena.webp', c: '#2f3b2b' },
    { n: 'Bravo breskva', en: ['Bravo peach'], p: 200, img: '/slike/breskva.webp' },
    { n: 'Bravo borovnica', en: ['Bravo blueberry'], p: 200, img: '/slike/borovnica.webp', c: '#372b3f' },
    { n: 'Bravo jabuka', en: ['Bravo apple'], p: 200, img: '/slike/jabuka.webp', c: '#263a30' },
    { n: 'Bravo narandža', en: ['Bravo orange'], p: 200, img: '/slike/narandza.webp' },
    { n: 'Multi Sola', s: 'Multivitamin', en: ['Multi Sola', 'Multivitamin'], p: 200, img: '/slike/sola.webp' },
    { n: 'Ružica', s: 'Đulsija, sok od ruže', en: ['Rose juice', 'Đulsija'], p: 200, img: '/slike/ruzica.webp' }] },
  { n: 'Energetska pića', k: 'Energy', en: 'Energy drinks', ken: 'Energy', icon: 'M13 2L5 13.500h6L10 22l9-12h-6.500z', items: [
    { n: 'Red Bull', en: ['Red Bull'], p: 300, img: '/slike/redbull.webp', c: '#2a3045' },
    { n: 'Guarana No Sleep', en: ['Guarana No Sleep'], p: 200, img: '/slike/guarana.webp', c: '#2f3b2b' },
    { n: 'Guarana Aphrodisiac', en: ['Guarana Aphrodisiac'], p: 200, img: '/slike/afro.webp' },
    { n: 'Ultra Energy', en: ['Ultra Energy'], p: 200, img: '/slike/ultra.webp' },
    { n: '28 Black', s: 'Açaí', en: ['28 Black', 'Açaí'], p: 200, img: '/slike/black.webp' }] },
  { n: 'Voda', en: 'Water', icon: 'M12 2.500c3 4 6.500 7.500 6.500 12a6.500 6.500 0 0 1-13 0c0-4.500 3.500-8 6.500-12zM9 15a3 3 0 0 0 3 3', items: [
    { n: 'Rosa', s: 'Negazirana', en: ['Rosa', 'Still'], p: 150, img: '/slike/rosa.webp', c: '#2b363f' },
    { n: 'Knjaz Miloš', s: 'Gazirana', en: ['Knjaz Miloš', 'Sparkling'], p: 150, img: '/slike/gazirana.webp', c: '#263a30' },
    { n: 'Knjaz Miloš limun', s: 'Gazirana', en: ['Knjaz Miloš lemon', 'Sparkling'], p: 150, img: '/slike/limun.webp', c: '#2f3b2b' }] },
  { n: 'Bezalkoholno', k: '0.0%', en: 'Alcohol free', ken: '0.0%', icon: 'M5 8h10v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2zM15 11h2a2.500 2.500 0 0 1 2.500 2.500v2A2.500 2.500 0 0 1 17 18h-2M5 8a2.500 2.500 0 0 1 1-4.500 3.500 3.500 0 0 1 6-.5 2.500 2.500 0 0 1 3 4.500zM8.500 12v5M11.500 12v5', items: [
    { n: 'Heineken 0.0', en: ['Heineken 0.0'], p: 250, img: '/slike/heineken.webp', c: '#263a30' },
    { n: 'Bavaria 0.0', en: ['Bavaria 0.0'], p: 250, img: '/slike/bavaria.webp' },
    { n: 'Somersby 0.0', en: ['Somersby 0.0'], p: 250, img: '/slike/somersby.webp' },
    { n: 'Kvas', en: ['Kvass'], p: 200, img: '/slike/kvas.webp' }] },
  { n: 'Kolači', en: 'Cakes', icon: 'M3 12L15 5c3.500 0 6 3 6 7zM3 12v7h18v-7M3 15.500h18M14 5a1.800 1.800 0 1 1 2.500-1.800', items: [
    { n: 'Medeno srce', s: 'S čokoladom', en: ['Honey heart', 'With chocolate'], p: 300, img: '/slike/srce.jpg', z: 1.12 },
    { n: 'Kapri', en: ['Kapri'], p: 300, img: '/slike/kapri.jpg', z: 1.12 },
    { n: 'Nutella', en: ['Nutella'], p: 300, img: '/slike/nutella.jpg', z: 1.12 },
    { n: 'Bueno', en: ['Bueno'], p: 300, img: '/slike/bueno.jpg', z: 1.12 },
    { n: 'Cheesecake', en: ['Cheesecake'], p: 300, img: '/slike/cheesecake.jpg', z: 1.12 },
    { n: 'Snickers', en: ['Snickers'], p: 300, img: '/slike/snickers.jpg', z: 1.12 }] }
];

// Pića u računanju cijene za ekipu
export const dr = {
  kafa: { label: ['Espresso', 'Espresso'], w: [['espresso', 'espressa', 'espressa'], ['espresso', 'espressos']], reg: 130, img: '/slike/espreso.webp' },
  sok: { label: ['Sok', 'Soft drink or juice'], w: [['sok', 'soka', 'sokova'], ['drink', 'drinks']], reg: 200, img: '/slike/cola.webp' }
};

// Tekstovi na bosanskom (bs) i engleskom (en)
export const txt = {
  bs: { slogan: 'Gdje kafa traje duže, dan je ljepši', home: 'Mjesto dobrog bilijara i pikada', note: 'Slike proizvoda su informativne.', menu: 'Meni', games: 'Igre', cats: 'Vrste pića i kolači', showAll: 'Prikaži cijeli meni', hideAll: 'Sakrij cijeli meni', play: 'Zaigraj partiju', game: 'Igra', pool: 'Bilijar', darts: 'Pikado', cost: 'Koliko košta za vašu ekipu?', total: 'Ukupno', less: 'Manje', more: 'Više', nav: 'Glavna navigacija', made: 'Izradio Ahmet',
    hour: 'za sat', leg: 'jedna partija', hw: ['sat', 'sata', 'sati'], lw: ['partija', 'partije', 'partija'], drag: 'Povuci bijelu kuglu unazad i pusti.', all: 'Sve kugle su unutra. Bravo!', pot: (n) => 'Ubačeno ' + n + ' od 6', rack: 'Složi ponovo', brk: 'Razbij', tap: 'Dodirni tablu, imaš tri strelice.', again: ' Dodirni za novu rundu.', pts: ' poena',
    bull: 'Centar!', outer: 'Zeleni krug.', miss: 'Promašaj.', dbl: 'Dupla ', trp: 'Trostruka ', hit: 'Pogodak ', tableAlt: 'Bilijarski sto sa bijelom i šest obojenih kugli', throwAlt: 'Baci strelicu u tablu', heroAlt: 'Enterijer kafića: plišane stolice, drveni stolovi i veliki prozori', neonAlt: 'Neonski natpis Theatro na zelenom zidu iznad tapaciranih sjedišta' },
  en: { slogan: 'Where coffee lasts longer, the day is brighter', home: 'The home of good billiards and darts', note: 'Product photos are for reference.', menu: 'Menu', games: 'Games', cats: 'Drinks and cakes', showAll: 'Show full menu', hideAll: 'Hide full menu', play: 'Play a round', game: 'Game', pool: 'Billiards', darts: 'Darts', cost: 'What will it cost your group?', total: 'Total', less: 'Less', more: 'More', nav: 'Main navigation', made: 'Made by Ahmet',
    hour: 'per hour', leg: 'one game', hw: ['hour', 'hours'], lw: ['game', 'games'], drag: 'Pull the white ball back and let go.', all: 'All balls are in. Well done!', pot: (n) => n + ' of 6 potted', rack: 'Rack again', brk: 'Break', tap: 'Tap the board, you have three darts.', again: ' Tap for a new round.', pts: ' points',
    bull: 'Bullseye!', outer: 'Outer bull.', miss: 'Missed.', dbl: 'Double ', trp: 'Triple ', hit: 'Hit ', tableAlt: 'Pool table with a white ball and six coloured balls', throwAlt: 'Throw a dart at the board', heroAlt: 'Café interior: velvet chairs, wooden tables and large windows', neonAlt: 'Theatro neon sign on a green wall above tufted seating' }
};
