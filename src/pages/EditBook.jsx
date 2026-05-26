import {
  useEffect,
  useState
} from "react";

import API from "../api/axios";

import {
  useNavigate,
  useParams
} from "react-router-dom";

import BookForm from "../components/BookForm";

function EditBook() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [book, setBook] = useState({
    title: "",
    author: "",
    genre: "",
    year: "",
    image: "",
  });

  const getBook = async () => {

    try {

      const res =
        await API.get(`/books/${id}`);

      setBook(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  useEffect(() => {
    getBook();
  }, []);

  const handleChange = (e) => {

    setBook({
      ...book,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await API.put(
        `/books/${id}`,
        book
      );

      navigate("/");

    } catch (error) {

      console.log(error);

    }
  };

  return (
    <div className="container mt-5">

      <BookForm
        book={book}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        buttonText="Update Book"
      />

    </div>
  );
}

export default EditBook;