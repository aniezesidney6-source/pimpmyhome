export const studio = {
  name: 'Pimpmyhome',
  wordmark: 'Pimpmyhome',
  tagline: 'Interior Design Studio',
  email: import.meta.env?.VITE_STUDIO_EMAIL?.trim() ?? '',
  phone: '+234 811 537 8396', // 08115378396
  phoneRaw: '+2348115378396',
  whatsappNumber: '+234 703 270 1763',
  location: 'Lagos, Nigeria',
  instagram: 'pimpmyhome_lagos',
  instagramUrl: 'https://instagram.com/pimpmyhome_lagos',
  tiktok: 'pimpmyhome_lagos',
  tiktokUrl: 'https://tiktok.com/@pimpmyhome_lagos',
  whatsapp: 'https://wa.me/2347032701763',
}

const still = (frame, alt) => ({ src: `/projects/stills/${frame}.jpg`, alt })

export const projects = [
  {
    id: 'the-oak-residence',
    title: 'The Oak Residence',
    category: 'Residential',
    description: 'A compact living room and bedroom shaped by integrated lighting, timber finishes and bold colour accents.',
    focus: 'A consistent approach to lighting links two rooms with different uses. In the living room, a built-in media wall anchors the seating area. In the bedroom, a backlit headboard and pendant set a quieter tone.',
    video: '/projects/proj-1.mp4',
    cover: still('1-4', 'Living room with an illuminated media wall, green sofa and timber detailing'),
    gallery: [
      still('1-2', 'Seating area with a green sofa, red accent chair and sculptural coffee table'),
      still('1-5', 'Bedroom with a padded headboard, textured wall and bedside pendant'),
    ],
  },
  {
    id: 'maison-verde',
    title: 'Double-Height Living',
    category: 'Residential',
    description: 'A double-height living and dining interior with curved seating, a glazed staircase and layered lighting.',
    focus: 'The living room is organised around low, curved seating and a tall feature wall. The glazed stair keeps sightlines open, while recessed lighting and a smaller seating nook bring the scale back down.',
    video: '/projects/proj-2.mp4',
    cover: still('2-4', 'Curved sofa and rounded coffee tables beside the glazed stair'),
    gallery: [
      still('2-3', 'Feature media wall beneath a lit tray ceiling'),
      still('2-6', 'Two lounge chairs beside a textured wall and floor-to-ceiling curtains'),
      still('3-3', 'Dining table and upholstered chairs beneath a chandelier'),
    ],
  },
  {
    id: 'atelier-noir',
    title: 'Olive & Gold Residence',
    category: 'Residential',
    description: 'Olive upholstery, warm ceiling lighting and dark timber accents connect a living room, dining area and bedroom.',
    focus: 'A wraparound sofa defines the living room. The ceiling lighting carries into the bedroom, while the dining area uses a smaller table and a sculptural wall light to create a distinct corner.',
    video: '/projects/proj-4.mp4',
    cover: still('4-3', 'Olive sectional facing a lit feature wall and sculptural ceiling fixture'),
    gallery: [
      still('4-1', 'Round dining table beside a sculptural wall light and framed artwork'),
      still('4-7', 'Living room with layered seating, dark curtains and a lit recessed ceiling'),
      still('4-4', 'Bedroom with a low upholstered headboard and warm cove lighting'),
    ],
  },
  {
    id: 'the-quiet-house',
    title: 'Coffee Bar Interior',
    category: 'Hospitality',
    description: 'A café interior with glowing archways, planted details and olive banquette seating.',
    focus: 'Lighting traces the curved wall niches and draws the eye along the seating area. Suspended planting softens the ceiling, and textured walls give the small space depth.',
    video: '/projects/proj-5.mp4',
    cover: still('5-3', 'Olive café banquette beneath a glowing archway'),
    gallery: [
      still('5-5', 'Seating area with warm pendant lights and suspended greenery'),
      still('5-4', 'Textured wall with a recessed display niche'),
    ],
  },
].map((project, index) => ({
  ...project,
  number: String(index + 1).padStart(2, '0'),
  featuredImage: project.cover.src,
  shareImage: `/projects/share/${project.id}.jpg`,
}))

export const getProject = (id) => projects.find((project) => project.id === id)

export const getNextProject = (id) => {
  const index = projects.findIndex((project) => project.id === id)
  return projects[(index + 1) % projects.length]
}

export const services = [
  {
    number: '01',
    title: 'Interior Design',
    body: 'Complete interior schemes, from concept and spatial narrative to the final placement of every object.',
  },
  {
    number: '02',
    title: 'Interior Architecture',
    body: 'Reworking plan, structure and light. We design the fabric of the space, not only its surfaces.',
  },
  {
    number: '03',
    title: 'Space Planning',
    body: 'Rigorous studies of circulation, proportion and use that make a plan feel inevitable.',
  },
  {
    number: '04',
    title: 'FF&E',
    body: 'Furniture, fixtures and equipment, specified, sourced, commissioned and managed to completion.',
  },
  {
    number: '05',
    title: 'Project Management',
    body: 'Contractor coordination, procurement and programme, held to the standard of the design.',
  },
  {
    number: '06',
    title: 'Styling & Art Direction',
    body: 'The final layer, objects, textiles, art and photography that let a space read as a whole.',
  },
]

export const philosophy = [
  {
    number: '01',
    word: 'Material',
    body: 'We design with a small number of honest materials and let them age. Patina is not wear; it is authorship over time.',
  },
  {
    number: '02',
    word: 'Light',
    body: 'Before surface, before object, there is light. Every plan we draw is first a study of where the sun falls.',
  },
  {
    number: '03',
    word: 'Function',
    body: 'Beauty that does not work is decoration. A room must hold a life comfortably before it is allowed to be admired.',
  },
  {
    number: '04',
    word: 'Time',
    body: 'We design against the trend cycle, rooms that will feel considered, not dated, a decade after the last coat of plaster.',
  },
]
