import type { MathProblemType } from './types';

export function normalizeMathInput(input: string): string {
  return input
    .trim()
    .replace(/^(?:please\s+)?(?:solve|calculate|compute|evaluate|simplify|find|what\s+is)\s+(?:the\s+(?:equation|expression|value\s+of)\s+)?/i, '')
    .replace(/[?।]+$/, '')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .trim();
}

export function classifyProblem(input: string): MathProblemType {
  const cleaned = normalizeMathInput(input).toLowerCase();

  // 1. Derivative check
  if (cleaned.includes('d/dx') || cleaned.includes('derivative') || cleaned.startsWith('diff(')) {
    return 'derivative';
  }

  // 2. Calculus Integral check
  if (
    cleaned.includes('\\int') ||
    cleaned.startsWith('integrate') ||
    cleaned.startsWith('int(') ||
    /int\s+/.test(cleaned) ||
    cleaned.endsWith(' dx')
  ) {
    return 'integral';
  }

  // 3. Trigonometry check: sin(30), cos(45), tan(60), sin^2 + cos^2
  if (
    /(sin|cos|tan|cot|sec|csc)\s*\(?/i.test(cleaned) ||
    (cleaned.includes('sin^2') && cleaned.includes('cos^2'))
  ) {
    return 'trigonometry';
  }

  // 4. Logarithm and Radicals: log(100), ln(e), sqrt(144), 2^x = 16
  if (
    /(log|ln|sqrt|√)\s*\(?/i.test(cleaned) ||
    /^[0-9\.]+\s*\^\s*[a-z]\s*=\s*[0-9\.]+$/i.test(cleaned)
  ) {
    return 'logarithm';
  }

  // 5. Advanced arithmetic: percent, factorial, gcd, lcm
  if (
    cleaned.includes('%') ||
    cleaned.includes('!') ||
    /(gcd|hcf|lcm)\s*\(?/i.test(cleaned)
  ) {
    return 'arithmetic_advanced';
  }

  // 6. System of 2 equations check (contains separator like comma or semicolon or newline, and both x and y)
  if ((cleaned.includes(',') || cleaned.includes(';') || cleaned.includes('\n')) && cleaned.includes('=')) {
    const parts = cleaned.split(/[,;\n]/).map((p) => p.trim()).filter(Boolean);
    if (parts.length === 2 && parts[0].includes('=') && parts[1].includes('=')) {
      return 'system2x2';
    }
  }

  // 7. Quadratic check
  if (
    cleaned.includes('=') &&
    (cleaned.includes('x^2') || cleaned.includes('x*x') || /x\s*\^\s*2/.test(cleaned))
  ) {
    return 'quadratic';
  }

  // 8. Linear equation check (contains '=' and variable)
  if (cleaned.includes('=') && /[a-z]/i.test(cleaned)) {
    return 'linear';
  }

  // 9. Pure arithmetic evaluation (including pi / π constants)
  const withoutPi = cleaned.replace(/\bpi\b|π/g, '3.14159');
  if (/^[\d\s\+\-\*\/\^\(\)\.]+$/.test(withoutPi)) {
    return 'expression';
  }

  // 10. Simplification of algebraic expression (no '=')
  if (/[a-z]/i.test(cleaned) && !cleaned.includes('=')) {
    return 'simplify';
  }

  return 'unsupported';
}
