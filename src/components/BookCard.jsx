import { Link } from "react-router-dom";

function BookCard({
  book,
  handleDelete
}) {

  return (
    <div className="col-md-4 mb-4">

      <div className="card shadow border-0 h-100">

        <img
          src={
            book.image ||
            "https://via.placeholder.com/300"
          }
          alt={book.title}
          className="card-img-top"
          style={{
            height: "300px",
            objectFit: "cover"
          }}
        />

        <div className="card-body">

          <h4 className="fw-bold">
            {book.title}
          </h4>

          <p>
            <strong>Author:</strong>
            {" "}
            {book.author}
          </p>

          <p>
            <strong>Genre:</strong>
            {" "}
            {book.genre}
          </p>

          <p>
            <strong>Year:</strong>
            {" "}
            {book.year}
          </p>

          <div className="d-flex gap-2">

            <Link
              to={`/edit/${book.id}`}
              className="btn btn-primary w-50"
            >
              Edit
            </Link>

            <button
              className="btn btn-danger w-50"
              onClick={() =>
                handleDelete(book.id)
              }
            >
              Delete
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default BookCard;
