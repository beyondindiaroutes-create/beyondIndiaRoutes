import { SITES, PICKUPS, VEHICLES, PARTNER_HOTELS, DRIVER_PER_DAY, MEAL_PER_PERSON_DAY, GUIDE_PER_DAY } from './data';

// Every room from every partner hotel
export const ALL_ROOMS = PARTNER_HOTELS.flatMap((h) =>
  h.rooms.map((r) => ({ ...r, hotelId: h.id, hotelName: h.name }))
);

// Old short ids (from ROOMS) point to the matching Orchid rooms
const ROOM_ALIAS = { dd: 'orchid-dd', dt: 'orchid-dt', st: 'orchid-st' };

export const initialTrip = {
  pickupId: 'gaya-air',
  dropId: '', // empty = same as pickup
  siteIds: [],
  vehicleId: 'sedan',
  nights: 1,
  travellers: 2,
  roomId: 'dd',
  plan: 'cp',
  meals: false,
  guide: false,
  lastSite: null,
};

// Sites in one direction are visited along a single out-and-back corridor,
// so each corridor costs 2 × the farthest selected site. Pickup and departure add their own distances.
export function calcTrip(t) {
  const sites = SITES.filter((s) => t.siteIds.includes(s.id));
  const pickup = PICKUPS.find((p) => p.id === t.pickupId) || PICKUPS[0];
  const drop = PICKUPS.find((p) => p.id === t.dropId) || pickup;
  const vehicle = VEHICLES.find((v) => v.id === t.vehicleId) || VEHICLES[0];
  const roomId = ROOM_ALIAS[t.roomId] || t.roomId;
  const room = ALL_ROOMS.find((r) => r.id === roomId) || ALL_ROOMS[0];

  const farthest = {};
  sites.forEach((s) => (farthest[s.corridor] = Math.max(farthest[s.corridor] || 0, s.km)));
  const sightKm = Object.values(farthest).reduce((a, b) => a + b * 2, 0);
  const km = Math.round(sightKm + pickup.km + drop.km);
  const days = t.nights + 1;

  const transport = Math.round(km * vehicle.rate) + (sites.length || pickup.km || drop.km ? days * DRIVER_PER_DAY : 0);
  const rooms = t.nights > 0 ? Math.ceil(t.travellers / room.guests) : 0;
  const stay = rooms * t.nights * (t.plan === 'cp' ? room.cp : room.ep);
  const meals = t.meals ? t.travellers * days * MEAL_PER_PERSON_DAY : 0;
  const guide = t.guide ? days * GUIDE_PER_DAY : 0;
  const total = transport + stay + meals + guide;

  return { sites, pickup, drop, vehicle, room, km, days, rooms, transport, stay, meals, guide, total, overCapacity: t.travellers > vehicle.seats };
}

export const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');