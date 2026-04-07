import { Link } from "react-router-dom";

function Navbar() {
  return (
    // Bootstrap navbar styling
    <nav className="navbar navbar-dark bg-dark px-3">

      {/* App title */}
      <Link className="navbar-brand text-white" to="/todos">
        Todo App
      </Link>

      {/* Navigation buttons */}
      <div>
        {/* Link changes URL without page reload */}
        <Link className="btn btn-light mx-2" to="/todos">
          Todos
        </Link>

        <Link className="btn btn-light" to="/contact">
          Contact
        </Link>
      </div>

    </nav>
  );
}

export default Navbar;