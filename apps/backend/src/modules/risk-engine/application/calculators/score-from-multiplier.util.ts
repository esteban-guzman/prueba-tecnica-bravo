/**
 * Centraliza la lógica que convierte un ratio (multiplier) y un umbral
 * máximo (maxMultiplier) en una puntuación entre 0 y 100.
 *
 * Reutiliza la lógica previamente duplicada en los calculadores.
 */
export function scoreFromMultiplier(multiplier: number, maxMultiplier: number): number {
  if (multiplier <= maxMultiplier * 0.5) {
    return 100;
  }
  if (multiplier <= maxMultiplier * 0.75) {
    return 80;
  }
  if (multiplier <= maxMultiplier) {
    return 60;
  }
  return Math.max(0, 40 - (multiplier - maxMultiplier) * 10);
}
