export type Artwork = {
  image: string;
  /** Describe the picture once it is a real artwork; leave empty for stand-ins. */
  alt: string;
  /** Place and size inside the repeating sheet, in pixels at scale 1. */
  x: number;
  y: number;
  width: number;
  height: number;
};

/**
 * The sheet repeats in every direction. Keep every artwork within MAX, and
 * every x and y at least MAX away from the far edge of the sheet.
 */
export const SHEET = { width: 2460, height: 2360 };
export const MAX = { width: 400, height: 420 };

const OPENING = "/temp/opening.jpg";
const PHONE = "/temp/phone.jpg";
const DESK = "/temp/desk.jpg";
const GRAPHIC = "/temp/graphic.jpg";

/** Stand-in pictures, to be replaced with real posters and artworks. */
export const ARTWORKS: Artwork[] = [
  { image: GRAPHIC, alt: "", x: 130, y: 60, width: 186, height: 232 },
  { image: DESK, alt: "", x: 590, y: 90, width: 262, height: 262 },
  { image: OPENING, alt: "", x: 1080, y: 40, width: 268, height: 356 },
  { image: PHONE, alt: "", x: 1560, y: 110, width: 280, height: 280 },
  { image: GRAPHIC, alt: "", x: 2010, y: 70, width: 340, height: 228 },

  { image: PHONE, alt: "", x: 60, y: 640, width: 272, height: 154 },
  { image: OPENING, alt: "", x: 640, y: 690, width: 270, height: 270 },
  { image: GRAPHIC, alt: "", x: 1130, y: 650, width: 200, height: 250 },
  { image: DESK, alt: "", x: 1500, y: 700, width: 288, height: 288 },
  { image: OPENING, alt: "", x: 2050, y: 630, width: 300, height: 200 },

  { image: DESK, alt: "", x: 90, y: 1230, width: 332, height: 416 },
  { image: GRAPHIC, alt: "", x: 600, y: 1290, width: 244, height: 306 },
  { image: PHONE, alt: "", x: 1070, y: 1240, width: 316, height: 316 },
  { image: OPENING, alt: "", x: 1600, y: 1300, width: 224, height: 280 },
  { image: DESK, alt: "", x: 1990, y: 1220, width: 360, height: 240 },

  { image: OPENING, alt: "", x: 150, y: 1880, width: 250, height: 312 },
  { image: PHONE, alt: "", x: 560, y: 1840, width: 370, height: 370 },
  { image: DESK, alt: "", x: 1140, y: 1900, width: 258, height: 258 },
  { image: GRAPHIC, alt: "", x: 1540, y: 1860, width: 400, height: 268 },
  { image: PHONE, alt: "", x: 2060, y: 1820, width: 190, height: 238 },
];
