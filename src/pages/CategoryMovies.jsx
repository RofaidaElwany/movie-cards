import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { Container, Row, Col } from "react-bootstrap";
import MovieCard from "../components/MovieCard";

const API_KEY = "9813ce01a72ca1bd2ae25f091898b1c7";
const IMG_PATH = "https://image.tmdb.org/t/p/w500/";

function CategoryMovies() {
  const { genreId } = useParams();
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    axios
      .get(`https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=${genreId}`)
      .then((res) => setMovies(res.data.results))
      .catch((err) => console.error(err));
  }, [genreId]);

  return (
    <Container className=" px-4 my-4">
      <h2>Movies in This Category</h2>
      <Row>
        {movies.map((movie) => (
          <Col key={movie.id} md={4} className="mb-4">
            <MovieCard movie={movie} imgPath={IMG_PATH} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default CategoryMovies;
