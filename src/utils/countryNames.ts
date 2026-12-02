// Maps common labels in the author table to Natural Earth / world-atlas names.
const aliases: Record<string, string> = {
  usa: "United States of America",
  us: "United States of America",
  "united states": "United States of America",
  uk: "United Kingdom",
  "south korea": "South Korea",
  "czech republic": "Czechia",
  türkiye: "Turkey",
  turkiye: "Turkey",
  russia: "Russia",
  vietnam: "Vietnam",
  uae: "United Arab Emirates",
};

export function toMapCountryName(country: string): string {
  const trimmed = country.trim();
  return aliases[trimmed.toLowerCase()] ?? trimmed;
}
