// =========================================================================
// Data alat berat. Ganti nama file gambar / spesifikasi sesuai kebutuhan.
// Spesifikasi di bawah hanya CONTOH — sesuaikan dengan data sebenarnya.
// =========================================================================

export const equipment = [
  {
    id: 'excavator',
    name: 'Excavator',
    category: 'Earthmoving',
    image: '/images/excavator.jpg',
    description:
      'Powerful hydraulic excavators for digging, trenching, and material handling on demanding job sites.',
    specs: [
      { label: 'Operating Weight', value: '20 – 36 tons' },
      { label: 'Engine Power', value: '110 – 200 kW' },
      { label: 'Bucket Capacity', value: '0.9 – 1.8 m³' },
      { label: 'Best For', value: 'Excavation, trenching, loading' },
    ],
  },
  {
    id: 'bulldozer',
    name: 'Bulldozer',
    category: 'Earthmoving',
    image: '/images/bulldozer.jpg',
    description:
      'Heavy-duty dozers built to push, grade, and clear large volumes of earth with precision and control.',
    specs: [
      { label: 'Operating Weight', value: '17 – 40 tons' },
      { label: 'Engine Power', value: '130 – 260 kW' },
      { label: 'Blade Capacity', value: '4.0 – 9.5 m³' },
      { label: 'Best For', value: 'Land clearing, grading, pushing' },
    ],
  },
  {
    id: 'wheel-loader',
    name: 'Wheel Loader',
    category: 'Loading',
    image: '/images/wheel-loader.jpg',
    description:
      'Versatile loaders for fast material loading, stockpiling, and transport across quarries and construction sites.',
    specs: [
      { label: 'Operating Weight', value: '12 – 24 tons' },
      { label: 'Engine Power', value: '100 – 190 kW' },
      { label: 'Bucket Capacity', value: '2.5 – 5.0 m³' },
      { label: 'Best For', value: 'Loading, stockpiling, hauling' },
    ],
  },
  {
    id: 'dump-truck',
    name: 'Dump Truck',
    category: 'Hauling',
    image: '/images/dump-truck.jpg',
    description:
      'Rugged haul trucks designed to move bulk materials efficiently over long distances and uneven terrain.',
    specs: [
      { label: 'Payload', value: '15 – 40 tons' },
      { label: 'Engine Power', value: '250 – 420 kW' },
      { label: 'Body Volume', value: '10 – 25 m³' },
      { label: 'Best For', value: 'Bulk haulage, mining, earthworks' },
    ],
  },
  {
    id: 'crane',
    name: 'Crane',
    category: 'Lifting',
    image: '/images/projects/highway-expansion/img-5.jpg',
    description:
      'Reliable mobile cranes for safe, accurate lifting of heavy structures, steel, and precast components.',
    specs: [
      { label: 'Lifting Capacity', value: '25 – 120 tons' },
      { label: 'Boom Length', value: '30 – 60 m' },
      { label: 'Type', value: 'Mobile / Crawler' },
      { label: 'Best For', value: 'Structural lifting, erection' },
    ],
  },
]
