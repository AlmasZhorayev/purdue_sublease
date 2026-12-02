import { BUILDINGS, type Building } from "@/data/buildings";

const EARTH_KM = 6371;
const DETOUR = 1.3; // streets aren't straight lines
const WALK_KMH = 5;
const BIKE_KMH = 15;

export function distanceKm(aLat: number, aLng: number, bLat: number, bLng: number) {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(bLat - aLat);
  const dLng = toRad(bLng - aLng);
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(toRad(aLat)) * Math.cos(toRad(bLat)) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_KM * Math.asin(Math.sqrt(h));
}

export function walkMinutes(lat: number, lng: number, b: Building) {
  return Math.max(1, Math.round(((distanceKm(lat, lng, b.lat, b.lng) * DETOUR) / WALK_KMH) * 60));
}

export function bikeMinutes(lat: number, lng: number, b: Building) {
  return Math.max(1, Math.round(((distanceKm(lat, lng, b.lat, b.lng) * DETOUR) / BIKE_KMH) * 60));
}

export function commuteTable(lat: number, lng: number) {
  return BUILDINGS.map((b) => ({ building: b, walk: walkMinutes(lat, lng, b), bike: bikeMinutes(lat, lng, b) }));
}
