export function pickById<T extends string>(id: string, arr: T[]): T {
  return arr[
    id.split("").reduce((s, c) => s + c.charCodeAt(0), 0) % arr.length
  ];
}
