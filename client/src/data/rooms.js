import deluxImg from '../assets/images/delux_room.jpeg';
import acImg from '../assets/images/ac_room.jpeg';
import nonAcImg from '../assets/images/non-ac_room.jpeg';
import dormImg from '../assets/images/doormetry1.jpeg';
import confImg from '../assets/images/confrence1.jpeg';
import studyImg from '../assets/images/study1.jpeg';
import diningImg from '../assets/images/dinning1.jpeg';

export const WHATSAPP_NUMBER = '919368054835';
export const PHONE_DISPLAY = '+91 9368054835';

// Single source of truth for everything bookable. The `id` values match the
// server's Booking.roomType enum, so every "Reserve" link now lands on a
// real booking form.
export const PRODUCTS = [
  {
    id: 'delux', kind: 'stay', name: 'Delux Room', tag: 'Premium', img: deluxImg,
    desc: 'Comfortable air-conditioned room with a double bed and designer interior.',
    amenities: ['Air Conditioning', 'Double Bed', 'WiFi', 'Attached Bathroom', 'Geyser', 'Wardrobe'],
    plans: [{ id: 'std', label: 'Per night', price: 1100 }],
  },
  {
    id: 'ac', kind: 'stay', name: 'AC Room', tag: 'Great value', img: acImg,
    desc: 'Comfortable air-conditioned room with basic amenities.',
    amenities: ['Air Conditioning', 'Double Bed', 'WiFi', 'Attached Bathroom'],
    plans: [{ id: 'std', label: 'Per night', price: 900 }],
  },
  {
    id: 'non-ac', kind: 'stay', name: 'Non-AC Room', tag: 'Budget', img: nonAcImg,
    desc: 'Well-ventilated room, ideal for a budget stay.',
    amenities: ['Ceiling Fan', 'Double Bed', 'WiFi', 'Shared Bathroom'],
    plans: [{ id: 'std', label: 'Per night', price: 750 }],
  },
  {
    id: 'dormitory', kind: 'stay', name: 'Dormitory', tag: 'Student rate', img: dormImg,
    desc: 'Shared accommodation with multiple beds. Students need a valid ID.',
    amenities: ['Ceiling Fan', 'Shared Beds', 'WiFi', 'Shared Bathroom', 'Locker'],
    plans: [
      { id: 'others', label: 'Others', price: 300 },
      { id: 'student', label: 'Students (valid ID)', price: 200 },
    ],
  },
  {
    id: 'conference', kind: 'venue', name: 'Conference Hall', tag: 'Events', img: confImg,
    desc: 'Fully air-conditioned hall for meetings, seminars, workshops and training programs.',
    amenities: ['Air Conditioning', 'Projector', 'Whiteboard', 'Sound System', 'Stage'],
    plans: [
      { id: '3hr', label: 'Up to 3 hours', price: 3500 },
      { id: '7hr', label: 'Up to 7 hours', price: 7000 },
    ],
  },
  {
    id: 'lounge', kind: 'venue', name: 'Mini Lounge (Lobby)', tag: 'Small groups', img: studyImg,
    desc: 'A comfortable space for small meetings, waiting and informal gatherings.',
    amenities: ['Air Conditioning', 'Comfortable Seating', 'TV'],
    plans: [{ id: '3hr', label: 'Up to 3 hours', price: 1800 }],
  },
  {
    id: 'dining', kind: 'dining', name: 'Hostel Dining Area', tag: 'Dining', img: diningImg,
    desc: 'Clean, hygienic dining hall for refreshments, lunch and dinner.',
    amenities: ['Hygienic', 'Large Capacity', 'Self Service', 'Dining Tables'],
    plans: [
      { id: 'refresh', label: 'Refreshment (up to 1 hr)', price: 300 },
      { id: 'meal', label: 'Lunch & dinner (up to 1 hr)', price: 600 },
    ],
  },
];

export const getProduct = (id) => PRODUCTS.find((p) => p.id === id);
export const isNightly = (p) => p.kind === 'stay';
export const minPrice = (p) => Math.min(...p.plans.map((x) => x.price));

export const quote = (product, planId, nights) => {
  const plan = product.plans.find((x) => x.id === planId) || product.plans[0];
  const qty = isNightly(product) ? Math.max(1, nights || 1) : 1;
  return { plan, qty, total: plan.price * qty };
};
