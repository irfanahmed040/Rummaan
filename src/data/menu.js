// Every dish on the Rummaan menu. Edit names or lines here; the page rebuilds from this file.
// `line` is the short description (leave it out to show the name alone).
// `img` is a file in /public/img (without .webp). Dishes with no honest photo match leave it out.
export const groups = [
  { title: 'Biryani & rice', dishes: [
    { name: 'Mutton Biryani', line: 'Mutton under saffron rice, finished on dum.', img: 'plate-mutton', cut: true },
    { name: 'Chicken Biryani', line: 'The classic, with fried onion all over the top.', img: 'handi', cut: true },
    { name: 'Beef Biryani', line: 'Deeper and richer, with fresh coriander.', img: 'plate-beef', cut: true },
    { name: 'Mutton Tahari', line: 'Rice and mutton cooked together in one pot.' },
    { name: 'Bagara Dalcha', line: 'Tempered rice with a lentil and meat stew.', img: 'dish-bagara-dalcha' },
    { name: 'Khichdi Khatta Kheema', line: 'Soft rice and lentils, sour gravy, spiced mince.', img: 'dish-khichdi-khatta-kheema' },
    { name: 'White Rice + Dal', line: 'Plain, warm and comforting.', img: 'dish-rice-dal' },
  ]},
  { title: 'Haleem', dishes: [
    { name: 'Beef Haleem / Harees', line: 'Beef and wheat, stirred slowly until silky.', img: 'haleem-bowl', cut: true },
  ]},
  { title: 'Chicken & beef', dishes: [
    { name: 'Chicken 65', line: 'Fried, red, and sharp with chilli.', img: 'dish-chicken-65' },
    { name: 'Dum ka Chicken', line: 'Chicken sealed in and cooked in its own steam.' },
    { name: 'Chicken Khorma', line: 'A thick, gentle gravy for scooping up with roti.', img: 'dish-chicken-khorma' },
    { name: 'Beef Fry', line: 'Dark, dry and full of spice.', img: 'dish-beef-fry' },
  ]},
  { title: 'Mutton', dishes: [
    { name: 'Mutton Marag', line: 'A light, peppery broth. Start with this.' },
    { name: 'Mutton Khorma', line: 'Slow-cooked in a thick, spiced gravy.', img: 'dish-mutton-khorma' },
    { name: 'Golden Mutton' },
    { name: 'Hyderabadi Mutton', line: "Mutton curry in the city's own style." },
    { name: 'Kashmiri Mutton', line: 'Deep red, warm rather than fierce.', img: 'dish-kashmiri-mutton' },
    { name: 'Afghani Mutton', line: 'Pale, creamy and mild.' },
    { name: 'Kaju Mutton', line: 'Mutton in a cashew gravy.' },
    { name: 'Pista Mutton', line: 'Mutton in a pistachio gravy.' },
  ]},
  { title: 'Bread', dishes: [
    { name: 'Rumali Roti', line: 'Thin as a handkerchief. Made for tearing.', img: 'dish-rumali-roti' },
  ]},
]
const lineFor = (name) => groups.flatMap((g) => g.dishes).find((d) => d.name === name)?.line

// Dish picks in the opening screen
export const picks = [
  { name: 'Chicken', kind: 'biryani', img: 'handi-sm', to: 'chicken' },
  { name: 'Mutton', kind: 'biryani', img: 'plate-mutton-sm', to: 'mutton' },
  { name: 'Beef', kind: 'biryani', img: 'plate-beef-sm', to: 'beef' },
  { name: 'Beef', kind: 'haleem', img: 'haleem-bowl-sm', to: 'haleem' },
]

// Menu words, explained
export const words = [
  ['Dum', 'Cooked under a sealed lid, in its own steam.'],
  ['Bagara', 'Tempered. Whole spices go into hot oil first.'],
  ['Khatta', 'Sour, most often from tamarind.'],
  ['Kheema', 'Minced meat.'],
  ['Marag', 'A light, peppery mutton broth.'],
  ['Rumali', 'From rumal, a handkerchief. The roti is that thin.'],
  ['Kaju, pista', 'Cashew and pistachio.'],
]

// Sideways-scrolling strip
export const strip = [
  { name: 'Chicken 65', img: 'dish-chicken-65', size: 'tall' },
  { name: 'Dum ka Chicken', tone: 'copper', spice: 'spice-2' },
  { name: 'Beef Fry', img: 'dish-beef-fry', size: 'wide' },
  { name: 'Khichdi Khatta Kheema', img: 'dish-khichdi-khatta-kheema', size: 'tall' },
  { name: 'Mutton Marag', tone: 'bone', spice: 'spice-1' },
  { name: 'Chicken Khorma', img: 'dish-chicken-khorma', size: 'tall' },
  { name: 'Bagara Dalcha', img: 'dish-bagara-dalcha', size: 'wide' },
  { name: 'Rumali Roti', img: 'dish-rumali-roti', size: 'wide' },
].map((d) => ({ ...d, line: lineFor(d.name) }))

// Stacked mutton cards
export const muttons = [
  { name: 'Golden Mutton', ur: 'سنہری', bg: '#e0a030', fg: '#3a1404' },
  { name: 'Hyderabadi Mutton', ur: 'حیدرآبادی', narrow: 0.72, bg: '#a52425', fg: '#f7efe9' },
  { name: 'Kashmiri Mutton', ur: 'کشمیری', narrow: 0.84, bg: '#6d0f1c', fg: '#ffd9c2' },
  { name: 'Afghani Mutton', ur: 'افغانی', bg: '#efe3d2', fg: '#4a1a10' },
  { name: 'Kaju Mutton', ur: 'کاجو', bg: '#d98f5c', fg: '#3a1408' },
  { name: 'Pista Mutton', ur: 'پستہ', bg: '#76883f', fg: '#fbf6e4' },
].map((d) => ({ ...d, line: lineFor(d.name) }))
