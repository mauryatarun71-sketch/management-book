import { useEffect, useState } from "react";

import API from "../api/axios";

// import Loader from "../components/Loader";
import BookCard from "../components/BookCard";
import SearchFilter from "../components/SearchFilter";

function Home() {

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");

  // ================= GET BOOKS =================

  const getBooks = async () => {

    try {

      const res = await API.get("/books");

      setBooks(
        Array.isArray(res.data)
          ? res.data
          : []
      );

    } catch (error) {

      console.log(error);

      setBooks([]);

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {
    getBooks();
  }, []);

  // ================= DELETE BOOK =================

  const handleDelete = async (id) => {

    try {

      await API.delete(`/books/${id}`);

      setBooks(
        books.filter(
          (book) => book.id !== id
        )
      );

    } catch (error) {

      console.log(error);

    }
  };

  // ================= SEARCH + FILTER =================

  const filteredBooks = books.filter((book) => {

    const matchesSearch =

      book.title
        ?.toLowerCase()
        .includes(search.toLowerCase())

      ||

      book.author
        ?.toLowerCase()
        .includes(search.toLowerCase());

    const matchesGenre =

      genre === ""

      ||

      book.genre === genre;

    return (
      matchesSearch &&
      matchesGenre
    );
  });

  // ================= LOADING =================

  // if (loading) {
  //   return <Loader />;
  // }

  return (
    <div className="container mt-4">

      <SearchFilter
        search={search}
        setSearch={setSearch}
        genre={genre}
        setGenre={setGenre}
      />

      <div className="row">

        {filteredBooks.length > 0 ? (

          filteredBooks.map((book) => (

            <BookCard
              key={book.id}
              book={book}
              handleDelete={handleDelete}
            />

          ))

        ) : (

          <h2 className="text-center">
            No Books Found
          </h2>

        )}

      </div>

    </div>
  );
}

export default Home;