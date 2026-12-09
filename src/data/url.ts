// Prefix a /public path with the deploy base (e.g. /salon-demo on GitHub Pages, / elsewhere).
export const asset = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;
