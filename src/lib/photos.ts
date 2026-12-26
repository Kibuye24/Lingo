/**
 * Remote photography. `unsplash` builds a sized, compressed Unsplash URL so
 * pictures stay crisp without shipping huge files; `photos` is the catalogue of
 * photo ids the app draws from (see `src/content/art.ts` for which goes where).
 */
export const unsplash = (id: string, w = 800, q = 70) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export const photos = {
  parisRooftops: "photo-1499856871958-5b9627545d1a",
  eiffel: "photo-1502602898657-3e91760cbb34",
  eiffelAlt: "photo-1511739001486-6bfe10ce785f",
  barcelona: "photo-1583422409516-2895a77efded",
  berlin: "photo-1560969184-10fe8719e047",
  cinqueTerre: "photo-1516483638261-f4dbaf036963",
  croissants: "photo-1555507036-ab1f4038808a",
  coffee: "photo-1495474472287-4d71bcdd2085",
  bakery: "photo-1509440159596-0249088772ff",
  market: "photo-1533900298318-6b8da08a523e",
  cafeInterior: "photo-1554118811-1e0d58224f24",
  avatar: "photo-1531123897727-8f129e1688ce",
  street: "photo-1522093007474-d86e9bf7ba6f",
  venice: "photo-1523906834658-6e24ef2386f9",
  /** Stone Town, Zanzibar */
  zanzibar: "photo-1713253981772-c3dcda50b748",
  /** Amsterdam canal */
  amsterdam: "photo-1534351590666-13e3e96b5017",
  rooftopsSunset: "photo-1768295983769-806a26c71f48",
  terrace: "photo-1790415266484-205acf6b7edd",
  metro: "photo-1547212234-09f28c095d50",
  friends: "photo-1758525226513-415b22b9ad54",
  workCafe: "photo-1783539577633-9a708553ca65",
  autumnStreet: "photo-1764966366801-85c92e8d2bc2",
} as const;

export type PhotoKey = keyof typeof photos;
