// Where each culture sits on the globe, and what each location button turns to. [lat, lng]
import type { LatLng } from "./Globe";

export const places: Record<string, LatLng> = {
  african: [2, 20],
  yoruba: [7.5, 4],
  ethiopian: [9, 39],
  latin_american: [-12, -66],
  brazilian: [-14, -50],
  mexican: [23, -102],
  american: [39, -98],
  arab: [25, 42],
  persian: [32, 54],
  turkish: [39, 35],
  jewish: [31.5, 35],
  indian: [22, 79],
  han_chinese: [34, 108],
  japanese: [36, 138],
  korean: [37, 128],
  filipino: [12, 122],
  french: [46, 2],
  italian: [42, 13],
  greek: [39, 22],
  polynesian: [-15, -170],
};

export const regionCentres: Record<string, LatLng> = {
  africa: [5, 20],
  asia: [28, 100],
  americas: [10, -80],
  europe: [48, 12],
  "middle-east": [28, 44],
  oceania: [-18, -165],
};
