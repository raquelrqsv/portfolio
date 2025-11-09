export function capitalizeFirst(text) {
  return text.toLowerCase().replace(/(?:^|\s)\S/g, a => a.toUpperCase());
}

export function capitalizeLimit(text) {
  if (text.length < 332) return text;
  else return `${text.substr(0, 332)} <span class="more">...</span>`;
}