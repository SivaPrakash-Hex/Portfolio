export type SegmentPercents = Record<string, [number, number]>

// Defaults you can tweak quickly. Values are percentages of the total frame length (0 to 1).
export const foxSegments: SegmentPercents = {
  idle: [0.0, 0.25],
  lookL: [0.25, 0.30],
  lookR: [0.30, 0.35],
  lookU: [0.35, 0.40],
  lookD: [0.40, 0.45],
  look: [0.25, 0.35],
  smile: [0.45, 0.60],
  hide: [0.60, 0.75],
  error: [0.75, 0.90],
}

export const puppySegments: SegmentPercents = {
  idle: [0.0, 0.25],
  lookL: [0.25, 0.30],
  lookR: [0.30, 0.35],
  lookU: [0.35, 0.40],
  lookD: [0.40, 0.45],
  look: [0.25, 0.35],
  smile: [0.45, 0.60],
  hide: [0.60, 0.75],
  error: [0.75, 0.90],
}

export const pandaSegments: SegmentPercents = {
  idle: [0.0, 0.25],
  lookL: [0.25, 0.30],
  lookR: [0.30, 0.35],
  lookU: [0.35, 0.40],
  lookD: [0.40, 0.45],
  look: [0.25, 0.35],
  smile: [0.45, 0.60],
  hide: [0.60, 0.75],
  error: [0.75, 0.90],
}
