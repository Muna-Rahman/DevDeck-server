// Tag cleanup shared by the cards endpoints. Same limits as the client
// (devdeck/src/lib/tags.js) so nothing gets silently trimmed differently.

export const MAX_TAGS = 10;
export const MAX_TAG_LENGTH = 30;

// Turns whatever the client sent into a tidy array of unique tags.
// Anything that isn't an array becomes [], so a bad payload can't break a save.
export function sanitizeTags(input) {
  if (!Array.isArray(input)) return [];

  const seen = new Set();
  const tags = [];

  for (const raw of input) {
    if (typeof raw !== "string") continue;

    const tag = raw.trim().replace(/^#+/, "").replace(/\s+/g, " ").trim().slice(0, MAX_TAG_LENGTH);
    const key = tag.toLowerCase();
    if (!tag || seen.has(key)) continue; // skip blanks and case-insensitive duplicates

    seen.add(key);
    tags.push(tag);
    if (tags.length === MAX_TAGS) break;
  }

  return tags;
}