/** Internal link that works under the GitHub Pages base path. */
export const href = (path = "") => `${import.meta.env.BASE_URL.replace(/\/$/, "")}/${path}`;
