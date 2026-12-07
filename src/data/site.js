// =========================================================================
// Data umum website KRATOS. Ubah teks / angka / kontak di sini saja.
// =========================================================================

const phone = '+62 822 9917 2533'

export const company = {
  name: 'KRATOS',
  tagline: 'Heavy Equipment Solutions',
  description:
    'KRATOS provides reliable heavy equipment rental, maintenance, and technical support for construction, mining, and infrastructure projects.',
  email: 'camelya.simaremare@student.president.ac.id',
  phone,
  whatsapp: phone.replace(/\D/g, ''), // 6282299172533 -> dipakai untuk link wa.me
  address: 'Jl. Industri Raya No. 88, Jakarta, Indonesia',
  hours: 'Mon – Sat, 08.00 – 17.00',
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'equipment', label: 'Equipment' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export const heroHighlights = [
  { icon: 'shield', title: 'Certified Fleet', text: 'Inspected before every deployment' },
  { icon: 'clock', title: '24/7 Support', text: 'Technicians ready on call' },
  { icon: 'truck', title: 'Nationwide Delivery', text: 'Equipment mobilised to your site' },
]

// Angka contoh — mudah diganti
export const stats = [
  { value: 15, suffix: '+', label: 'Years of Experience' },
  { value: 250, suffix: '+', label: 'Units in Fleet' },
  { value: 500, suffix: '+', label: 'Projects Completed' },
  { value: 98, suffix: '%', label: 'Client Satisfaction' },
]

export const aboutPoints = [
  'Modern, well-maintained fleet from trusted global brands',
  'Operators and technicians with certified field experience',
  'Safety-first procedures on every project site',
]

export const whyChooseUs = [
  {
    icon: 'users',
    title: 'Experienced Team',
    text: 'Engineers, operators, and technicians with years of hands-on field experience across large-scale projects.',
  },
  {
    icon: 'award',
    title: 'Quality Equipment',
    text: 'Every unit is inspected, serviced, and tested so it arrives on site ready to perform at full capacity.',
  },
  {
    icon: 'zap',
    title: 'Reliable Service',
    text: 'On-time delivery and responsive scheduling keep your project moving without costly downtime.',
  },
  {
    icon: 'headset',
    title: 'Professional Support',
    text: 'A dedicated support team is available throughout your project, from first inquiry to final handover.',
  },
]

// size: '' | 'wide' | 'tall' | 'banner'  (mengatur bentuk di grid galeri)
export const projects = [
  { id: 1, title: 'Highway Expansion', location: 'Java, Indonesia', category: 'Infrastructure', image: '/images/projects/highway-expansion/img-3.jpg', size: 'wide' },
  { id: 2, title: 'Industrial Site Preparation', location: 'Banten, Indonesia', category: 'Earthworks', image: '/images/projects/industrial-site-preparation/img-4.jpg', size: '' },
  { id: 3, title: 'Mining Haul Road', location: 'Kalimantan, Indonesia', category: 'Mining', image: '/images/project-3.png', size: 'tall' },
  { id: 4, title: 'Port Development', location: 'Sumatra, Indonesia', category: 'Marine', image: '/images/projects/port-development/img-4.jpg', size: '' },
  { id: 5, title: 'Residential Township', location: 'Bekasi, Indonesia', category: 'Construction', image: '/images/projects/residential-township/img-3.jpg', size: 'wide' },
  { id: 6, title: 'Dam Reinforcement', location: 'West Java, Indonesia', category: 'Civil Works', image: '/images/projects/dam-reinforcement/img-1.jpg', size: 'banner' },
]
