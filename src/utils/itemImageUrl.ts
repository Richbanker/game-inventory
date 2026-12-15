export function getItemImageUrl(path: string): string {
  return path.startsWith('/assets/icons/')
    ? `${import.meta.env.BASE_URL}${path.slice(1)}`
    : path
}
