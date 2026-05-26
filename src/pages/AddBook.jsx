import { useState } from "react";

import API from "../api/axios";

import { useNavigate } from "react-router-dom";

import BookForm from "../components/BookForm";

function AddBook() {

  const navigate = useNavigate();

  const [book, setBook] = useState({
    title: "",
    author: "",
    genre: "",
    year: "",
    image: "",
  });

  const handleChange = (e) => {

    setBook({
      ...book,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await API.post(
        "/books",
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
        buttonText="Add Book"
      />

    </div>
  );
}

export default AddBook;