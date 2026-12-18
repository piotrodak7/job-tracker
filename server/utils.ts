export function withoutNulls(obj: object) {
  return Object.fromEntries(
    Object.entries(obj).filter(([, value]) => value !== null),
  );
}
