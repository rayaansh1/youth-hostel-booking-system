import { withPhotos } from './photoFolders';
import deluxImg from '../assets/images/delux_room.jpeg';
import acImg from '../assets/images/ac_room.jpeg';
import nonAcImg from '../assets/images/non-ac_room.jpeg';
import dorm1 from '../assets/images/doormetry1.jpeg';
import dorm2 from '../assets/images/doormetry2.jpeg';
import dorm3 from '../assets/images/doormetry3.jpeg';
import conf1 from '../assets/images/confrence1.jpeg';
import conf2 from '../assets/images/confrence2.jpeg';
import conf3 from '../assets/images/confrence3.jpeg';
import dine1 from '../assets/images/dinning1.jpeg';
import dine2 from '../assets/images/dinning2.jpeg';
import dine3 from '../assets/images/dinning3.jpeg';
import lobby1 from '../assets/images/reception1.jpeg';
import lobby2 from '../assets/images/reception2.jpeg';
import study1 from '../assets/images/study1.jpeg';
import study2 from '../assets/images/study2.jpeg';
import park1 from '../assets/images/parking1.jpeg';
import park2 from '../assets/images/parking2.jpeg';
import park3 from '../assets/images/parking3.jpeg';
import corridor from '../assets/images/gallery.jpeg';

// ---------- contact (single place to edit) ----------
export const WHATSAPP_NUMBER = '918171284536'; // number the WhatsApp buttons use
export const PHONES = [
  { display: '+91 93680 54835', tel: '+919368054835' },
  { display: '+91 81712 84536', tel: '+918171284536' },
];
export const PHONE_DISPLAY = PHONES[0].display;
export const EMAIL = 'myh.agra@gmail.com';
export const ADDRESS = 'MG Road, Agra, Uttar Pradesh';
export const SOCIAL = [
  { id: 'instagram', label: 'Instagram', handle: '@youthhostelagra', href: 'https://www.instagram.com/youthhostelagra' },
  { id: 'facebook', label: 'Facebook', handle: 'Youth Hostel Agra', href: 'https://www.facebook.com/share/1DPjrv7UDn/' },
  { id: 'twitter', label: 'X (Twitter)', handle: '@Agrayouthhostel', href: 'https://x.com/Agrayouthhostel' },
  { id: 'threads', label: 'Threads', handle: '@youthhostelagra', href: 'https://www.threads.com/@youthhostelagra' },
  { id: 'youtube', label: 'YouTube', handle: '@youthhostelagra', href: 'https://youtube.com/@youthhostelagra' },
];

// ---------- bookable products ----------
// pricing modes: room = price x nights | person = price x guests x nights
//                flat-night = price x nights | slot = price | hourly = price x hours
export const PRODUCTS = [
  {
    id: 'delux', group: 'rooms', kind: 'stay', pricing: 'room', name: 'Delux Room', tag: 'Premium',
    photos: withPhotos([deluxImg], 'delux'),
    desc: 'Air-conditioned room with a double bed, designer interior and attached bathroom.',
    facts: ['Rooms R4, R2, R5', 'Max 2 people'],
    amenities: ['Air Conditioning', 'Double Bed', 'WiFi', 'Attached Bathroom', 'Geyser', 'Wardrobe'],
    unit: 'per room / night', maxGuests: 2,
    plans: [{ id: 'std', label: 'Per room, per night', price: 1100 }],
  },
  {
    id: 'ac', group: 'rooms', kind: 'stay', pricing: 'room', name: 'AC Room', tag: 'Great value',
    photos: withPhotos([acImg], 'ac'),
    desc: 'Comfortable air-conditioned room with a double bed and attached bathroom.',
    facts: ['Rooms R1, R3', 'Max 2 people'],
    amenities: ['Air Conditioning', 'Double Bed', 'WiFi', 'Attached Bathroom'],
    unit: 'per room / night', maxGuests: 2,
    plans: [{ id: 'std', label: 'Per room, per night', price: 900 }],
  },
  {
    id: 'non-ac', group: 'rooms', kind: 'stay', pricing: 'room', name: 'Non-AC Room', tag: 'Budget',
    photos: withPhotos([nonAcImg], 'non-ac'),
    desc: 'Well-ventilated room with a double bed, ideal for a budget stay.',
    facts: ['Rooms R6, R7', 'Max 2 people'],
    amenities: ['Ceiling Fan', 'Double Bed', 'WiFi', 'Shared Bathroom'],
    unit: 'per room / night', maxGuests: 2,
    plans: [{ id: 'std', label: 'Per room, per night', price: 750 }],
  },
  {
    id: 'dormitory', group: 'dorms', kind: 'stay', pricing: 'person', name: 'Dormitories', tag: 'Student rate',
    photos: withPhotos([dorm1, dorm2, dorm3], 'dormitory'),
    desc: 'Six dormitories (D1 to D6) with shared beds. Students pay a fixed ₹200, with a valid ID.',
    facts: ['Dormitories D1 to D6', 'Price per person'],
    amenities: ['Ceiling Fan', 'Shared Beds', 'WiFi', 'Shared Bathroom', 'Locker'],
    note: 'Follow all our social media accounts and ask the hostel office about a discounted rate.',
    unit: 'per person / night', maxGuests: 20,
    plans: [
      { id: 'student', label: 'Students (fixed, valid ID)', price: 200 },
      { id: 'others', label: 'Other guests', price: 300 },
      { id: 'full', label: 'Full dormitory, up to 20 people', price: 6000, mode: 'flat-night', fixedGuests: 20 },
    ],
  },
  {
    id: 'lounge', group: 'spaces', kind: 'venue', pricing: 'slot', name: 'Mini Lobby', tag: 'Small groups',
    photos: withPhotos([lobby1, lobby2], 'lounge'),
    desc: 'For small gatherings, meetings and group activities. Seats up to 35 people.',
    facts: ['Up to 35 people', '3 hours'],
    amenities: ['Seating for 35', 'Reception side', 'AC (optional)', 'Sound system (optional)'],
    unit: 'per 3 hours', maxGuests: 35, needsTime: true,
    plans: [
      { id: 'base', label: 'Mini Lobby, 3 hours', price: 1800 },
      { id: 'ac', label: 'With AC, 3 hours', price: 2300 },
      { id: 'sound', label: 'With sound system, 3 hours', price: 2500 },
    ],
  },
  {
    id: 'conference', group: 'spaces', kind: 'venue', pricing: 'slot', name: 'Conference Hall', tag: 'Events',
    photos: withPhotos([conf1, conf2, conf3], 'conference'),
    desc: 'Fully equipped hall for meetings, seminars and workshops, with AC, Wi-Fi and a sound system.',
    facts: ['AC', 'Wi-Fi', 'Sound system'],
    amenities: ['Air Conditioning', 'Wi-Fi', 'Sound System', 'Stage'],
    unit: 'per slot', maxGuests: 300,
    plans: [
      { id: 'morning', label: '10:00 AM to 1:00 PM (3 hours)', price: 3500 },
      { id: 'afternoon', label: '2:00 PM to 5:00 PM (3 hours)', price: 3500 },
      { id: 'fullday', label: 'Full day, 10:00 AM to 9:00 PM', price: 10500 },
    ],
  },
  {
    id: 'dining', group: 'spaces', kind: 'dining', pricing: 'hourly', name: 'Dining Area', tag: 'Group dining',
    photos: withPhotos([dine1, dine2, dine3], 'dining'),
    desc: 'A dedicated dining space for group gatherings. Groups of 15 to 20 minimum, up to 100 people.',
    facts: ['15 to 100 people', 'Per hour'],
    amenities: ['Hygienic', 'Large Capacity', 'Dining Tables', 'Self Service'],
    unit: 'per hour', minGuests: 15, maxGuests: 100, hourly: true, needsTime: true,
    plans: [{ id: 'hourly', label: 'Group dining, per hour', price: 600 }],
  },
];

// Not bookable online, shown as information panels
export const RESOURCE_CENTRE = {
  name: 'Resource Centre',
  tag: 'Students only',
  photos: withPhotos([study1, study2], 'resource-centre'),
  desc: 'A space that encourages learning, creativity, physical activity and overall youth development. Exclusively for students.',
  groups: [
    { icon: '♟️', title: 'Indoor games', text: 'Carrom and chess' },
    { icon: '🏸', title: 'Outdoor sports', text: 'Badminton' },
    { icon: '💻', title: 'Computer access', text: 'One hour per student for learning and knowledge-sharing' },
    { icon: '📚', title: 'Library', text: 'Books, magazines and newspapers' },
    { icon: '🧠', title: 'Knowledge activities', text: 'Information-sharing and youth-related educational activities' },
    { icon: '🧘', title: 'Wellness', text: 'Yoga, Zumba and meditation' },
    { icon: '🛍️', title: 'Kiosk', text: 'Kiosk access on site' },
  ],
};

export const PARKING = {
  name: 'Parking',
  tag: 'Guests only',
  photos: withPhotos([park1, park2, park3], 'parking'),
  desc: 'Parking is included with every hostel guest booking. It is reserved for registered hostel guests and is not available to outsiders or non-guests.',
};

export const CORRIDOR_PHOTO = corridor;

export const getProduct = (id) => PRODUCTS.find((p) => p.id === id);
export const isNightly = (p) => p.kind === 'stay';
export const minPrice = (p) => Math.min(...p.plans.map((x) => x.price));

// Price for a booking. opts: { nights, guests, hours }
export const quote = (product, planId, opts = {}) => {
  const plan = product.plans.find((x) => x.id === planId) || product.plans[0];
  const nights = Math.max(1, opts.nights || 1);
  const guests = Math.max(1, Number(opts.guests) || 1);
  const hours = Math.max(1, Number(opts.hours) || 1);
  const mode = plan.mode || product.pricing;

  let total; let detail;
  switch (mode) {
    case 'person': total = plan.price * guests * nights; detail = `₹${plan.price} × ${guests} guest${guests > 1 ? 's' : ''} × ${nights} night${nights > 1 ? 's' : ''}`; break;
    case 'flat-night': total = plan.price * nights; detail = `₹${plan.price} × ${nights} night${nights > 1 ? 's' : ''}`; break;
    case 'hourly': total = plan.price * hours; detail = `₹${plan.price} × ${hours} hour${hours > 1 ? 's' : ''}`; break;
    case 'room': total = plan.price * nights; detail = `₹${plan.price} × ${nights} night${nights > 1 ? 's' : ''}`; break;
    default: total = plan.price; detail = 'Fixed price for the slot';
  }
  return { plan, total, detail, nights, guests, hours };
};
