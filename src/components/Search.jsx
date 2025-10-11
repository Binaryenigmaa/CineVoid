import searchIcon from "/search.svg";
const Search = ({ queryString, setSearchText }) => {
  return (
    <div>
      <img
        src={searchIcon}
        className="relative lg:top-[2.1rem] lg:left-5 top-7.5 left-2"
      />
      <input
        className="lg:h-7 lg:w-2xl lg:p-6 lg:pl-13 w-72 p-2 pl-9 rounded-lg bg-dark-100 placeholder:text-light-200 focus:outline-2 focus:outline-offset-2 focus:outline-violet-500 font-bold text-white"
        type="text"
        placeholder="Search through 300+ movies online"
        value={queryString}
        onChange={(e) => setSearchText(e.target.value)}
      />
    </div>
  );
};

export default Search;
