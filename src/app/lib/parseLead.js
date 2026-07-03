export function parseLead(str) {
  try {
    // Convert Python-style dict string to JSON
    const jsonString = str.replace(/'/g, '"');

    return JSON.parse(jsonString);
  } catch (err) {
    return null;
  }
}