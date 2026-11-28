function fold(value: string) {
  return value.trim().toLocaleLowerCase('tr-TR');
}

function containsText(haystack: string, needle: string) {
  const folded = fold(needle);
  return folded.length > 0 && fold(haystack).includes(folded);
}

/** One line for the match card. Drops a repeated district and keeps a site note that is not already in the name. */
export function formatMatchPropertyLabel(nickname: string, officialLocation: string) {
  const name = nickname.trim();
  const location = officialLocation.trim();
  if (!name) return location;
  if (!location) return name;

  const [placeRaw, ...noteParts] = location.split('·');
  const place = placeRaw.trim();
  const note = noteParts.join('·').trim().replace(/\s+/g, ' ');
  const district = (place.includes('/') ? place.split('/').pop() : place)?.trim() ?? '';
  const nameAlreadyLocates = containsText(name, place) || containsText(name, district);

  let label = nameAlreadyLocates || !place ? name : `${place} • ${name}`;
  if (note && !containsText(label, note)) label = `${label} · ${note}`;
  return label;
}
