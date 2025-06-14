import { Link } from "react-router-dom";

function Nav() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark py-4" aria-label="Offcanvas navbar large">
      <div className="container-fluid">
      <Link className="navbar-brand fs-2 fw-bold" to="/">EventManager</Link>
      <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="offcanvas"
          data-bs-target="#offcanvasNavbar2"
          aria-controls="offcanvasNavbar2"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="offcanvas offcanvas-end text-bg-dark"
          tabIndex="-1"
          id="offcanvasNavbar2"
          aria-labelledby="offcanvasNavbar2Label"
        >
          <div className="offcanvas-header">
            <h5 className="offcanvas-title" id="offcanvasNavbar2Label">Menu</h5>
            <button
              type="button"
              className="btn-close btn-close-white"
              data-bs-dismiss="offcanvas"
              aria-label="Close"
            ></button>
          </div>

          <div className="offcanvas-body">
            <ul className="navbar-nav justify-content-end flex-grow-1 pe-3">
              <li className="nav-item">
                <Link className="nav-link fs-3" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link fs-3" to="/about">About</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link fs-3" to="/events">Events</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link fs-3" to="/shop">Shop</Link>
              </li>
            </ul>
             <div class="d-lg-flex col-lg-1 justify-content-lg-center "> <button class="btn btn-primary rounded-1 px-4 py-2  fs-3">Login</button> </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Nav;
