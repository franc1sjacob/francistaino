export type HatPreset = "december" | boolean;

export function wearsHat(preset: HatPreset, now: Date = new Date()): boolean {
  return preset === "december" ? now.getMonth() === 11 : preset;
}
