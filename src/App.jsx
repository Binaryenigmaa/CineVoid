import { useEffect, useState, useRef } from "react";
import Search from "./components/Search";
// import Trending from "./components/Trending.jsx";
import { toast } from "react-hot-toast";
import { BASE_URL, options } from "./config/tmdb_api_config.js";
import MovieCard from "./components/MovieCard.jsx";
import hero from "/hero.png";
import logo from "/logo.png";
import noImage from "/no-movie.png";
import Spinner from "./components/Spinner.jsx";
import { useDebounce } from "react-use";
import { fetchTrendingMovies, updateMovieCount } from "./config/appwrite.js";

const App = () => {
  const [moviesList, setMoviesList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [queryString, setQueryString] = useState("");
  const [trendingMovies, setTrendingMovies] = useState([]);

  const [debQuery, setDebQuery] = useState("");
  useDebounce(() => setDebQuery(queryString), 300, [queryString]);

  const popularSectionRef = useRef(null);

  // FUNCTIONS
  async function fetchMovies(query = "") {
    // fetches movies based on the query. If no query is passed, then it fetches the popular movies
    setIsLoading(true);
    try {
      const endPoint = query
        ? `${BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
        : `${BASE_URL}/discover/movie?sort_by=popularity.desc`;

      const response = await fetch(endPoint, options);

      if (!response.ok) {
        toast.error(`Failed to Fetch Movies. Try reloading!`);
        throw new Error(`Failed to fetch movies`);
      }

      const data = await response.json();

      if (data.Response === "False") {
        toast.error(data.Error || `Failed to fetch movies`);
        setMoviesList([]);
        return;
      }
      // fetching data from the api and storing it in moviesList
      setMoviesList(data.results || []);
      console.log(data.results);
      if (query && data.results.length > 0) {
        // updating the count of searched movie in the db.
        await updateMovieCount(query, data.results[0]);
      }
    } catch (error) {
      console.log(`error in fetchMovies:`, error);
    } finally {
      setIsLoading(false);
    }
  }

  async function loadTrendingMovies() {
    try {
      const movies = await fetchTrendingMovies();
      // movies.rows is an array of objects.
      setTrendingMovies(movies.rows);
    } catch (error) {
      console.log(`error in loadingTrendingMovies`, error);
    }
  }

  useEffect(() => {
    fetchMovies(debQuery);
  }, [debQuery]);

  useEffect(() => {
    loadTrendingMovies();
  }, []);

  useEffect(() => {
    if (moviesList.length > 0 && popularSectionRef?.current) {
      popularSectionRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [moviesList]);

  return (
    <main>
      <div className="pattern" />
      <div className="main-container">
        <header>
          <div className="images-hero">
            <img src={logo} alt="CineVoid Logo" />
            <img src={hero} className="mt-[-4rem] " alt="Movie images" />
          </div>
          <h1>
            Find <span className="text-gradient">Movies</span> You'll Love
            Without the Hassle
          </h1>
          <Search queryString={queryString} setSearchText={setQueryString} />
        </header>
        <section className="mt-10 w-full flex flex-col">
          <h2 className="font-bold pl-6">Trending</h2>
          <div className="trending-container flex flex-col lg:flex-row">
            {trendingMovies.length > 0 &&
              trendingMovies.map((movie, index) => (
                <div className="trending-item relative">
                  <span className="trending-number absolute top-2 left-2 text-white text-lg font-bold px-2 py-1 rounded">
                    {index + 1}.
                  </span>

                  <img
                    key={index}
                    className="p-5 bg-dark-100 rounded-xl h-72 object-cover"
                    src={movie.poster_url || noImage}
                  />
                </div>
              ))}
          </div>
        </section>
        {isLoading ? (
          <Spinner />
        ) : (
          <section className="popular" ref={popularSectionRef}>
            {moviesList.length > 0 &&
              moviesList.map((movie) => (
                <MovieCard
                  key={movie.id}
                  poster={movie.poster_path}
                  rating={movie.vote_average}
                  lang={movie.original_language}
                  title={movie.title}
                />
              ))}
          </section>
        )}
      </div>
    </main>
  );
};

export default App;
