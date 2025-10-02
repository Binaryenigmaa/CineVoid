import { useEffect } from "react";
import Search from "./components/Search";
import hero from "/hero.png";
import logo from "/logo.png";
import { API_KEY, options, BASE_URL } from "./constants/tmdb_api_config";

const App = () => {
  return (
    <main>
      <div className="pattern" />
      <div className="main-container">
        <header>
          <div className="images">
            <img src={logo} alt="cineVoid logo" />
            <img src={hero} alt="Movie images" />
          </div>
          <h1>
            Find <span className="text-gradient">Movies</span> You'll Love
            Without the Hassle
          </h1>
          <Search />
        </header>
      </div>
    </main>
  );
};

export default App;
