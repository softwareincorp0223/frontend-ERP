export default function filterData<T>(data: T[], search: string, keys: (keyof T)[]): T[] {
  const lowerSearch = search.toLowerCase();
  return data.filter(item =>
    keys.some(key => String(item[key]).toLowerCase().includes(lowerSearch))
  );
}
