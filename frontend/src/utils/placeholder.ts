// Generates a self-contained inline SVG placeholder image (as a data URI)
// so the UI never depends on an external placeholder-image service that
// may be unreachable (e.g. blocked by network policy, offline demo, etc.).
export const placeholderImage = (width: number, height: number, label: string = ''): string => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <rect width="100%" height="100%" fill="#2b2b2b" />
      <text x="50%" y="50%" fill="#888" font-family="sans-serif" font-size="${Math.max(10, Math.floor(Math.min(width, height) / 8))}" text-anchor="middle" dominant-baseline="middle">${label}</text>
    </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};
