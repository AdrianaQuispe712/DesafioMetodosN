import { getExerciseConfig } from './exercises';

const TOLERANCE = 0.0001;
const MAX_ITERATIONS = 100;

interface BisectionIteration {
  iteration: number;
  a: number;
  b: number;
  m: number;
  fa: number;
  fb: number;
  fm: number;
  error: number;
  tol: number;
}

interface NewtonIteration {
  iteration: number;
  xn: number;
  fxn: number;
  fpxn: number;
  xn1: number;
  error: number;
  tol: number;
}

interface SecantIteration {
  iteration: number;
  xn_1: number;
  xn: number;
  fxn_1: number;
  fxn: number;
  xn1: number;
  error: number;
  tol: number;
}

function bisectionMethod(
  f: (x: number) => number,
  a: number,
  b: number
): { root: number; iterations: BisectionIteration[]; finalError: number } {
  const iterations: BisectionIteration[] = [];
  let iter = 0;
  let error = Infinity;

  while (iter < MAX_ITERATIONS) {
    const m = (a + b) / 2;
    const fa = f(a);
    const fb = f(b);
    const fm = f(m);

    error = Math.abs(fm);
    const tol = TOLERANCE;

    iterations.push({
      iteration: iter,
      a,
      b,
      m,
      fa,
      fb,
      fm,
      error,
      tol
    });

    if (error < TOLERANCE) {
      break;
    }

    if (fa * fm < 0) {
      b = m;
    } else {
      a = m;
    }

    iter++;
  }

  return {
    root: (a + b) / 2,
    iterations,
    finalError: error
  };
}

function newtonMethod(
  f: (x: number) => number,
  fp: (x: number) => number,
  x0: number
): { root: number; iterations: NewtonIteration[]; finalError: number } {
  const iterations: NewtonIteration[] = [];
  let xn = x0;
  let iter = 0;
  let error = Infinity;

  while (iter < MAX_ITERATIONS) {
    const fxn = f(xn);
    const fpxn = fp(xn);
    const xn1 = xn - fxn / fpxn;

    error = Math.abs(xn1 - xn);
    const tol = TOLERANCE;

    iterations.push({
      iteration: iter,
      xn,
      fxn,
      fpxn,
      xn1,
      error,
      tol
    });

    if (error < TOLERANCE) {
      break;
    }

    xn = xn1;
    iter++;
  }

  return {
    root: xn,
    iterations,
    finalError: error
  };
}

function secantMethod(
  f: (x: number) => number,
  x0: number,
  x1: number
): { root: number; iterations: SecantIteration[]; finalError: number } {
  const iterations: SecantIteration[] = [];
  let xn_1 = x0;
  let xn = x1;
  let iter = 0;
  let error = Infinity;

  while (iter < MAX_ITERATIONS) {
    const fxn_1 = f(xn_1);
    const fxn = f(xn);
    const xn1 = xn - (fxn * (xn - xn_1)) / (fxn - fxn_1);

    error = Math.abs(xn1 - xn);
    const tol = TOLERANCE;

    iterations.push({
      iteration: iter,
      xn_1,
      xn,
      fxn_1,
      fxn,
      xn1,
      error,
      tol
    });

    if (error < TOLERANCE) {
      break;
    }

    xn_1 = xn;
    xn = xn1;
    iter++;
  }

  return {
    root: xn,
    iterations,
    finalError: error
  };
}

export function solveExercise(exerciseId: number, method: 'bisection' | 'newton' | 'secant') {
  const config = getExerciseConfig(exerciseId);
  const results: any[] = [];

  config.ranges.forEach((range) => {
    let result;

    switch (method) {
      case 'bisection':
        result = bisectionMethod(config.f, range.a, range.b);
        break;
      case 'newton':
        result = newtonMethod(config.f, config.fp, range.x0 || range.a);
        break;
      case 'secant':
        result = secantMethod(config.f, range.x0 || range.a, range.x1 || range.b);
        break;
    }

    results.push(result);
  });

  return {
    roots: results,
    method
  };
}
