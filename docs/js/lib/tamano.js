// 1536000 → "1,5 MB".
export function tamano(bytes) {
  const [divisor, unidad] = bytes >= 1e9 ? [1e9, "GB"] : [1e6, "MB"];
  return `${(bytes / divisor).toLocaleString("es-ES", { maximumFractionDigits: 1 })} ${unidad}`;
}
