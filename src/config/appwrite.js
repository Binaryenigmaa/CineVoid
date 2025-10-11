import { Client, TablesDB, Query, ID } from "appwrite";

const PROJECT_ID = import.meta.env.VITE_APPWRITE_PROJECT_ID;
const DB_ID = import.meta.env.VITE_APPWRITE_DB_ID;
const DB_ENPOINT = import.meta.env.VITE_APPWRITE_ENDPOINT;
const TABLE_ID = import.meta.env.VITE_APPWRITE_TABLE_ID;

const db_options = {
  databaseId: DB_ID,
  tableId: TABLE_ID,
};

const client = new Client().setEndpoint(DB_ENPOINT).setProject(PROJECT_ID);

const db = new TablesDB(client);

export const fetchTrendingMovies = async () => {
  try {
    const trendingMovies = await db.listRows({
      ...db_options,
      queries: [Query.limit(5), Query.orderDesc("count")],
    });
    // trendingMovies is an object.
    return trendingMovies;
  } catch (error) {
    console.log(error);
  }
};

export const updateMovieCount = async (searchTerm, movie) => {
  // takes the search term and the entire movie object as args.
  try {
    // checking if the row exists in the db
    const getRowInfo = await db.listRows({
      ...db_options,
      queries: [Query.equal("searchedMovie", searchTerm)],
    });

    // if the row exists, then update the count.
    if (getRowInfo.total > 0) {
      const row_id = getRowInfo.rows[0].$id;
      const currentCount = getRowInfo.rows[0].count;
      await db.updateRow({
        ...db_options,
        rowId: row_id,
        data: { count: currentCount + 1 },
      });
    } else {
      // if the row does not exist, then create a new row
      await db.createRow({
        ...db_options,
        rowId: ID.unique(),
        data: {
          searchedMovie: searchTerm,
          count: 1,
          movie_id: movie.id,
          poster_url: `http://image.tmdb.org/t/p/w500/${movie.poster_path}`,
        },
      });
    }
  } catch (error) {
    console.log(error);
  }
};
