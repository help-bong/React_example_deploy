import { Link } from "react-router-dom";
import "../App.css";
import PropTypes from "prop-types";

function Movie({ id, poster, title, genres }) {
  return (
    <>
      <h3>
        <Link to={`/movie/${id}`}>{title}</Link>
      </h3>
      <img src={poster} alt="poster" width="400px" height="400px" />
      <ul>
        {genres.map((genre, index) => (
          <li key={index}>{genre}</li>
        ))}
      </ul>
    </>
  );
}

Movie.propTypes = {
  poster: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  genres: PropTypes.arrayOf(PropTypes.string).isRequired,
};

export default Movie;