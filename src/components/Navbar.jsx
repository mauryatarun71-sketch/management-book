import { Link } from "react-router-dom";

function Navbar() {

  return (
    <nav className="navbar navbar-dark bg-dark px-4">

      <Link
        to="/"
        className="navbar-brand fw-bold fs-3"
      >
         Book Store
      </Link>

      <Link
        to="/add"
        className="btn btn-warning"
      >
        Add Book
      </Link>

    </nav>
  );
}

export default Navbar;