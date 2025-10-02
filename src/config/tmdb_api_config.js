export const BASE_URL = `https://api.themoviedb.org/3`;
export const API_KEY = import.meta.env.VITE_TMDB_API_READ_ACCESS_TOKEN;
export const options = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
};
