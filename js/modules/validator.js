export function isValidTitle(title) {
  return typeof title === "string" && title.trim().length > 0;
}

export function isValidJSON(text) {
  try {
    JSON.parse(text);
    return true;
  } catch {
    return false;
  }
}
