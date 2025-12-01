export interface ExerciseConfig {
  f: (x: number) => number;
  fp: (x: number) => number;
  equation: string;
  ranges: Array<{ a: number; b: number; x0?: number; x1?: number }>;
  plotRange: [number, number];
}

export function getExerciseConfig(exerciseId: number): ExerciseConfig {
  switch (exerciseId) {
    case 1:
      return {
        f: (x) => Math.pow(x, 3) - Math.exp(0.8 * x) - 20,
        fp: (x) => 3 * Math.pow(x, 2) - 0.8 * Math.exp(0.8 * x),
        equation: 'x³ - e^(0.8x) - 20 = 0',
        ranges: [
          { a: 0, b: 4, x0: 4, x1: 2 },
          { a: 4, b: 8, x0: 4, x1: 3.5 }
        ],
        plotRange: [0, 8]
      };

    case 2:
      return {
        f: (x) => 3 * Math.sin(0.5 * x) - 0.5 * x + 2,
        fp: (x) => 1.5 * Math.cos(0.5 * x) - 0.5,
        equation: '3sin(0.5x) - 0.5x + 2 = 0',
        ranges: [
          { a: 4, b: 7, x0: 5, x1: 5.5 }
        ],
        plotRange: [0, 8]
      };

    case 3:
      return {
        f: (x) => Math.pow(x, 3) - Math.pow(x, 2) * Math.exp(-0.5 * x) - 3 * x + 1,
        fp: (x) => 3 * Math.pow(x, 2) - 2 * x * Math.exp(-0.5 * x) + 0.5 * Math.pow(x, 2) * Math.exp(-0.5 * x) - 3,
        equation: 'x³ - x²e^(-0.5x) - 3x + 1 = 0',
        ranges: [
          { a: 0, b: -1.5, x0: -1.5, x1: -1.1 },
          { a: -1.5, b: -1.2, x0: -1.3, x1: -1.2 },
          { a: -1.5, b: -1.225, x0: -1.25, x1: -1.2 }
        ],
        plotRange: [-2, 2]
      };

    case 4:
      return {
        f: (x) => Math.pow(Math.cos(x), 2) - 0.5 * x * Math.exp(0.3 * x) + 5,
        fp: (x) => -2 * Math.cos(x) * Math.sin(x) - 0.5 * Math.exp(0.3 * x) * (1 + 0.3 * x),
        equation: 'cos²(x) - 0.5xe^(0.3x) + 5 = 0',
        ranges: [
          { a: 2.5, b: 5, x0: 3.75, x1: 2.5 }
        ],
        plotRange: [0, 6]
      };

    default:
      return {
        f: (x) => x,
        fp: (x) => 1,
        equation: '',
        ranges: [{ a: 0, b: 1 }],
        plotRange: [0, 1]
      };
  }
}
