// Campus buildings a seeker can pick for commute scoring.
// Coordinates are approximate (good enough for walking-time estimates in the demo).

export type Building = {
  code: string;
  name: string;
  lat: number;
  lng: number;
};

export const BUILDINGS: Building[] = [
  { code: "WALC", name: "Wilmeth Active Learning Center", lat: 40.4274, lng: -86.9132 },
  { code: "ARMS", name: "Armstrong Hall (Engineering)", lat: 40.4312, lng: -86.9148 },
  { code: "LWSN", name: "Lawson (Computer Science)", lat: 40.4277, lng: -86.9168 },
  { code: "EE", name: "Electrical Engineering", lat: 40.4287, lng: -86.9116 },
  { code: "BRNG", name: "Beering Hall (Liberal Arts)", lat: 40.4255, lng: -86.916 },
  { code: "KRAN", name: "Krannert (Business)", lat: 40.4238, lng: -86.9109 },
  { code: "LILY", name: "Lilly Hall (Life Sciences)", lat: 40.4236, lng: -86.9175 },
  { code: "PMU", name: "Purdue Memorial Union", lat: 40.4247, lng: -86.911 },
  { code: "CREC", name: "France A. Córdova Rec Center", lat: 40.4285, lng: -86.9222 },
];

export const BUILDING_BY_CODE = Object.fromEntries(BUILDINGS.map((b) => [b.code, b]));
