// paths
const search = `/search/movie`;
const discover = `/discover/movie`;

export const response_format = {
  page: 1,
  results: [
    {
      adult: false,
      backdrop_path: "/1RgPyOhN4DRs225BGTlHJqCudII.jpg",
      genre_ids: [16, 28, 14, 53],
      id: 1311031,
      original_language: "ja",
      original_title: "劇場版「鬼滅の刃」無限城編 第一章 猗窩座再来",
      overview:
        "The Demon Slayer Corps are drawn into the Infinity Castle, where Tanjiro, Nezuko, and the Hashira face terrifying Upper Rank demons in a desperate fight as the final battle against Muzan Kibutsuji begins.",
      popularity: 668.2088,
      poster_path: "/sUsVimPdA1l162FvdBIlmKBlWHx.jpg",
      release_date: "2025-07-18",
      title: "Demon Slayer: Kimetsu no Yaiba Infinity Castle",
      video: false,
      vote_average: 7.8,
      vote_count: 326,
    },
  ],
  total_pages: 52599,
  total_results: 1051980,
};

const appwrite_response_data = {
  total: 1,
  rows: [
    {
      searchedMovie: "demon slayer",
      poster_url: "https://www.demonslayer.com",
      count: null,
      movie_id: 123456,
      $id: "68e8f7c2002e6e4214a7",
      $sequence: 2,
      $createdAt: "2025-10-10T12:10:42.916+00:00",
      $updatedAt: "2025-10-10T12:10:42.916+00:00",
      $permissions: [],
      $databaseId: "68e766c60020ffef5e21",
      $tableId: "trending-movies",
    },
  ],
};
