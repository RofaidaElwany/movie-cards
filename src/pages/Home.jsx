import { useEffect, useState } from "react";
import axios from "axios";
import MovieCard from "../components/MovieCard";
import { Container, Row, Col } from "react-bootstrap";
import Slider from "../components/Slider";

const API_URL =
  "https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=9813ce01a72ca1bd2ae25f091898b1c7";
const IMG_PATH = "https://image.tmdb.org/t/p/w500/";

function Home() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    axios
      .get(API_URL)
      .then((res) => setMovies(res.data.results))
      .catch((err) => console.error("Error fetching movies:", err));
  }, []);

  return (
    <Container fluid className="px-4 my-4">

      {/* ✅ Slider */}
      <Slider />

      {/* ✅ Heading */}
      <h2 className="text-center mb-4">🎬 Popular Movies</h2>

      {/* ✅ Movie Cards */}
      <Row>
  {movies.map((movie) => (
    <Col key={movie.id} md={3} sm={6} xs={12} className="mb-4">
      <MovieCard movie={movie} imgPath={IMG_PATH} />
    </Col>
  ))}
</Row>

    </Container>
  );
}

export default Home;
