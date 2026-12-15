import { SITES, PICKUPS, VEHICLES, ROOMS, DRIVER_PER_DAY, MEAL_PER_PERSON_DAY, GUIDE_PER_DAY } from './data';

export const initialTrip = {
  pickupId: 'gaya-air',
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
// so each corridor costs 2 × the farthest selected site. Pickup + drop add 2 × pickup distance.
export function calcTrip(t) {
  const sites = SITES.filter((s) => t.siteIds.includes(s.id));
  const pickup = PICKUPS.find((p) => p.id === t.pickupId) || PICKUPS[0];
  const vehicle = VEHICLES.find((v) => v.id === t.vehicleId) || VEHICLES[0];
  const room = ROOMS.find((r) => r.id === t.roomId) || ROOMS[0];

  const farthest = {};
  sites.forEach((s) => (farthest[s.corridor] = Math.max(farthest[s.corridor] || 0, s.km)));
  const sightKm = Object.values(farthest).reduce((a, b) => a + b * 2, 0);
  const transferKm = pickup.km * 2;
  const km = Math.round(sightKm + transferKm);
  const days = t.nights + 1;

  const transport = Math.round(km * vehicle.rate) + (sites.length || pickup.km ? days * DRIVER_PER_DAY : 0);
  const rooms = t.nights > 0 ? Math.ceil(t.travellers / room.guests) : 0;
  const stay = rooms * t.nights * (t.plan === 'cp' ? room.cp : room.ep);
  const meals = t.meals ? t.travellers * days * MEAL_PER_PERSON_DAY : 0;
  const guide = t.guide ? days * GUIDE_PER_DAY : 0;
  const total = transport + stay + meals + guide;

  return { sites, pickup, vehicle, room, km, days, rooms, transport, stay, meals, guide, total, overCapacity: t.travellers > vehicle.seats };
}

export const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
