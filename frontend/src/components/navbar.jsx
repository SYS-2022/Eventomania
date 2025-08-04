import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import logoname from "../assets/logoname.png";
import logo from "../../logo.png";

function Nav() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const checkSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (session?.user) {
        setLoggedIn(true);
        setUser(session.user);
      }
    };

    checkSession();

    const { data: listener } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        if (session?.user) {
          setLoggedIn(true);
          setUser(session.user);
        } else {
          setLoggedIn(false);
          setUser(null);
        }
      }
    );

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    localStorage.removeItem("isAdmin");
    localStorage.removeItem("role");
    window.location.href = "/";
  };

  const handleNavLinkClick = () => {
    const offcanvas = document.querySelector(".offcanvas.show");
    if (offcanvas) {
      const bsOffcanvas = bootstrap.Offcanvas.getInstance(offcanvas);
      bsOffcanvas.hide();
    }
  };

  return (
    <>
      <style>
        {`
          .text-gradient {
            background: linear-gradient(135deg, #6f42c1, #d63384);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }
          .btn-gradient {
            background: linear-gradient(135deg, #6f42c1, #d63384);
            color: #fff;
            border: none;
            transition: all 0.3s ease;
          }
          .btn-gradient:hover {
            background: linear-gradient(135deg, #5a34a0, #b12c72);
            color: #fff;
            box-shadow: 0 0 10px rgba(214, 51, 132, 0.4);
          }
          .nav-link-hover {
            position: relative;
            display: inline-block;
            transition: color 0.3s ease;
          }
          .nav-link-hover::after {
            content: "";
            position: absolute;
            left: 0;
            bottom: -3px;
            width: 0%;
            height: 2px;
            background-color: #d63384;
            transition: width 0.3s ease;
          }
          .nav-link-hover:hover::after {
            width: 100%;
          }
          .offcanvas-header {
            border-bottom: 1px solid #444;
          }
          .sticky-top {
            top: 0;
            z-index: 1030;
            background: linear-gradient(to bottom right, #1b1326, #2c1a40);
          }
          .logo-img {
            height: 60px;
            width: auto;
            max-width: 200px;
            object-fit: contain;
          }

          @media (max-width: 768px) {
            .logo-img {
              height: 45px;
              max-width: 150px;
            }
          }
          @media (max-width: 768px) {
            .offcanvas {
              width: 80% !important;
            }
          }
        `}
      </style>

      <nav className="sticky-top navbar navbar-expand-lg navbar-dark py-4 shadow-sm" aria-label="Offcanvas navbar large">
        <div className="container-fluid px-4">
<Link className="navbar-brand d-flex align-items-center gap-2" to="/">
  <img src="/logo.png" alt="Eventomania icon" className="logo" style={{ height: "50px", width: "50px", marginTop: "0px" }} />
  <img src={logoname} alt="Eventomania name" className="logo-img" />
</Link>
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
              <h5 className="offcanvas-title fw-semibold" id="offcanvasNavbar2Label">
                Menu
              </h5>
              <button
                type="button"
                className="btn-close btn-close-white"
                data-bs-dismiss="offcanvas"
                aria-label="Close"
              ></button>
            </div>

            <div className="offcanvas-body">
              <ul className="navbar-nav justify-content-center flex-grow-1 pe-3 gap-lg-3">
                <li className="nav-item">
                  <Link onClick={handleNavLinkClick} className="nav-link fs-5 fw-medium nav-link-hover" to="/">
                    Home
                  </Link>
                </li>
                <li className="nav-item">
                  <Link onClick={handleNavLinkClick} className="nav-link fs-5 fw-medium nav-link-hover" to="/about">
                    About
                  </Link>
                </li>
                <li className="nav-item">
                  <Link onClick={handleNavLinkClick} className="nav-link fs-5 fw-medium nav-link-hover" to="/events">
                    Events
                  </Link>
                </li>
                <li className="nav-item">
                  <Link onClick={handleNavLinkClick} className="nav-link fs-5 fw-medium nav-link-hover" to="/shop">
                    Shop
                  </Link>
                </li>
              </ul>

              <div className="d-flex align-items-center gap-3 ms-lg-auto mt-3 mt-lg-0">
                {loggedIn ? (
                  <>
                    <span className="text-white fs-6 fw-semibold mb-0">
                      Hello, {user?.user_metadata?.name || user?.email}
                    </span>
                    <button onClick={handleLogout} className="btn btn-gradient px-4 py-2 fs-5 fw-semibold rounded-3">
                      Logout
                    </button>
                  </>
                ) : (
                <Link to="/login" onClick={handleNavLinkClick}>
                  <button className="btn btn-gradient px-4 py-2 fs-5 fw-semibold rounded-3">
                    Login
                  </button>
                </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Nav;