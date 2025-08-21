export type Op = '<=' | '>=' | '<' | '>' | '=';
export function parseOp(input?: string): { op: Op; value: number } | null {
  if (!input) return null;
  const m = input.replace(/\s+/g, '').match(/^(<=|>=|<|>|=)(\d+(?:\.\d+)?)$/);
  if (!m) return null;
  return { op: m[1] as Op, value: Number(m[2]) };
}
