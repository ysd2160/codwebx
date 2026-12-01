import { Project } from '../types'

export const projectsData: Project[] = [
  {
    id: 'good-vibes-cafe',
    number: '01',
    name: 'Good Vibes Cafe',
    category: 'WEBSITE + POS SOLUTION',
    title: 'A cafe website and a POS for billing and inventory',
    description:
      'We built the cafe’s website and delivered a POS solution that handles billing and inventory management for daily service.',
    challenge:
      'The cafe needed fast counter billing during rush hours, reliable printing on compact 58mm Bluetooth thermal printers, quick cash return calculation, split payments (Cash + UPI), separate dine-in and takeaway orders, and a clear view of stock.',
    solution:
      'We built a lightweight, touch-friendly POS with thermal receipt printing, split payment auto-calculation, sequential collision-safe bill numbers (GVC-0001) and inventory management, alongside a responsive website with the menu.',
    techStack: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
    outcome:
      'In daily use at the cafe in Ahmedabad for fast cashier orders, thermal receipt printing, stock tracking and real-time sales visibility.',
    type: 'client_delivery',
    badge: 'Delivered client project',
    image: '/assets/images/modern-cafe-menu1.webp',
    aspectRatio: 'wide',
    features: [
      'Billing with Bluetooth thermal receipt printing (58mm)',
      'Inventory management with made-to-order stock toggle',
      'Cash return calculator and split payment auto-fill',
      'Dine-in and takeaway orders with table numbers',
      'Sequential collision-safe bill numbering (GVC-0001)',
    ],
    ctaText: 'View project details',
    ctaHref: '#contact',
  },
]
