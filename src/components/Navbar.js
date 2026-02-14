import PropTypes from "prop-types";
import { Link } from "react-router-dom";

export default function Navbar(props) {

  const colorPalette = {
    backgroundColor: props.myColor,
    width: "30px",
    height: "30px",
    border: "1px solid black",
    cursor: "pointer"
  };

  return (
    <>
      <nav className={`navbar navbar-expand-lg navbar-${props.Mode} bg-${props.Mode}`}>
        <div className="container-fluid">

          <Link className="navbar-brand" to="/text">
            {props.titlename}
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">

              <li className="nav-item">
                <Link className="nav-link active" to="/text">
                  Home
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link active" to="/about">
                  {props.about}
                </Link>
              </li>

            </ul>

            <form className="d-flex">
              <input className="form-control me-2" type="search" placeholder="Search" />
              <button className="btn btn-success" type="submit">
                Search
              </button>
            </form>
          </div>

          {/* Color Picker */}
          <input
            type="color"
            className="mx-2"
            value={props.myColor}
            onChange={props.setBgColor}
            style={colorPalette}
          />

          {/* Dark / Light Switch */}
          <div className="form-check form-switch mx-2">
            <input
              className="form-check-input"
              type="checkbox"
              onChange={props.EnableMode}
              role="switch"
              id="switchCheckDefault"
            />
            <label
              className={`form-check-label text-${props.Mode === "dark" ? "light" : "dark"}`}
              htmlFor="switchCheckDefault"
            >
              Enable {props.Mode === "dark" ? "Light" : "Dark"} Mode
            </label>
          </div>

        </div>
      </nav>
    </>
  );
}

Navbar.propTypes = {
  titlename: PropTypes.string.isRequired,
  about: PropTypes.string.isRequired,
};
