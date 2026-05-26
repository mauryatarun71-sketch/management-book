function SearchFilter({
  search,
  setSearch,
  genre,
  setGenre,
}) {

  return (
    <div className="row mb-4">

      <div className="col-md-6 mb-2">

        <input
          type="text"
          className="form-control"
          placeholder="Search by title or author"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

      </div>

      <div className="col-md-6">

        <select
          className="form-control"
          value={genre}
          onChange={(e) =>
            setGenre(e.target.value)
          }
        >

          <option value="">
            All Genres
          </option>

          <option value="Programming">
            Programming
          </option>

          <option value="Finance">
            Finance
          </option>

          <option value="Self Help">
            Self Help
          </option>

        </select>

      </div>

    </div>
  );
}

export default SearchFilter;