export function padLeft(value, length, fill = ' ') {
  return String(value).padStart(length, fill);
}
