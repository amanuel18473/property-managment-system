export const ETHIOPIAN_CITIES = [
  "Addis Ababa",
  "Dire Dawa",
  "Mekelle",
  "Gondar",
  "Bahir Dar",
  "Hawassa",
  "Jimma",
  "Dessie",
  "Adama",
  "Harar",
  "Jijiga",
  "Shashemene",
  "Arba Minch",
  "Asella",
  "Debre Markos",
  "Debre Birhan",
  "Adigrat",
  "Axum",
  "Bishoftu",
  "Sodo"
] as const;

export type EthiopianCity = typeof ETHIOPIAN_CITIES[number]; 