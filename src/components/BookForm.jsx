function BookForm({
  book,
  handleChange,
  handleSubmit,
  buttonText
}) {

  return (
    <form
      className="card shadow-lg p-4"
      onSubmit={handleSubmit}
    >

      <h2 className="mb-4">
        {buttonText}
      </h2>

      <input
        type="text"
        name="title"
        placeholder="Book Title"
        className="form-control mb-3"
        value={book.title}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="author"
        placeholder="Author Name"
        className="form-control mb-3"
        value={book.author}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="genre"
        placeholder="Genre"
        className="form-control mb-3"
        value={book.genre}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="year"
        placeholder="Published Year"
        className="form-control mb-3"
        value={book.year}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="image"
        placeholder="Book Image URL"
        className="form-control mb-3"
        value={book.image}
        onChange={handleChange}
        required
      />

      <button className="btn btn-success">
        {buttonText}
      </button>

    </form>
  );
}

export default BookForm;