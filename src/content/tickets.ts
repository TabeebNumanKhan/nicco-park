import { media } from './media'
import type { Extra, Ticket } from './types'

export const tickets: Ticket[] = [
  {
    id: 'dry',
    name: 'Dry Park',
    shortName: 'Dry Park',
    price: 700,
    funFestPrice: 595,
    summary: 'Entry + all Dry Park rides',
    description: 'All Dry Park rides are included, from the Cyclone and the Skyloop to the Toy Train. The Bull Ride is paid at the ride.',
    includes: ['Entry + all Dry Park rides', 'Cyclone, Skyloop and Sky Diver included'],
    excludes: ['Water Park, Snow Park', 'Bull Ride (paid at the ride)'],
  },
  {
    id: 'water',
    name: 'Water Park',
    shortName: 'Water Park',
    price: 700,
    funFestPrice: 595,
    summary: 'A full day at Wet-O-Wild',
    description: 'A full day at Wet-O-Wild: the slides, the wave pool and the splash zones.',
    includes: ['Full day at Wet-O-Wild', 'Every slide, the wave pool and Pirate Bay'],
    excludes: ['Dry Park rides, Snow Park'],
  },
  {
    id: 'snow',
    name: 'Snow Park',
    shortName: 'Snow Park',
    price: 600,
    funFestPrice: 510,
    summary: 'Entry to Snow Park',
    description: 'Entry to Nicco’s Snow Park, Kolkata’s largest snow park.',
    includes: ['Entry to Snow Park'],
    excludes: ['Dry Park rides, Water Park'],
  },
  {
    id: 'two',
    name: 'Any Two Parks Combo',
    shortName: 'Any 2 Parks',
    price: 1200,
    funFestPrice: 1020,
    popular: true,
    choose: 2,
    summary: 'Any two of Dry Park, Water Park and Snow Park',
    description: 'Pick any two parks for the same day: Dry Park, Water Park or Snow Park.',
    includes: ['Any two parks, same day', 'You choose the two when you book'],
    excludes: ['Bull Ride (paid at the ride)'],
  },
  {
    id: 'three',
    name: 'Three Parks Combo',
    shortName: 'All 3 Parks',
    price: 1600,
    funFestPrice: 1360,
    summary: 'Dry Park + Water Park + Snow Park',
    description: 'All three parks in one day: every Dry Park ride, a full day at Wet-O-Wild and entry to Snow Park.',
    includes: ['Every Dry Park ride', 'Full day at Wet-O-Wild', 'Entry to Snow Park'],
    excludes: ['Bull Ride (paid at the ride)'],
  },
]

export const extras: Extra[] = [
  {
    id: 'bowl',
    name: 'Super Bowl: entry + 1 game',
    note: 'Pick a lane time after adding. Booked in the same cart.',
    price: 350,
    image: media('bowl15', 'Neon-lit bowling lanes'),
    needsLaneSlot: true,
  },
  {
    id: 'pool',
    name: 'Pool table, 20 minutes',
    note: 'For two players, at Super Bowl.',
    price: 150,
    image: media('bowl3', 'Pool tables at Super Bowl'),
  },
  {
    id: 'meal',
    name: 'Chinese combo meal',
    note: 'Veg or non-veg, at the food court.',
    price: 250,
    image: media('event2', 'Evening lawn at the park'),
  },
]

export const bowlRates = [
  { item: 'Entry', price: '₹100' },
  { item: 'Bowling, one game', price: '₹250' },
  { item: 'Pool table, 20 min for two', price: '₹150' },
  { item: 'Air hockey, one game', price: '₹60 · two for ₹150' },
  { item: 'Coin-operated games, per coin', price: '₹80' },
]

export const laneTimes = ['1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM']

export const MIN_PRICE = 600
