'use client';
import { createContext, useContext, useState } from 'react';
import { initialTrip } from './pricing';

const Ctx = createContext(null);
export const useTrip = () => useContext(Ctx);

export function TripProvider({ children }) {
  const [trip, setTrip] = useState(initialTrip);
  const patch = (p) => setTrip((t) => ({ ...t, ...p }));
  const toggleSite = (id) =>
    setTrip((t) => {
      const has = t.siteIds.includes(id);
      const siteIds = has ? t.siteIds.filter((x) => x !== id) : [...t.siteIds, id];
      return { ...t, siteIds, lastSite: has ? siteIds[siteIds.length - 1] || null : id };
    });
  return <Ctx.Provider value={{ trip, patch, toggleSite }}>{children}</Ctx.Provider>;
}
