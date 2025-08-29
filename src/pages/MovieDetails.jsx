// src/pages/MovieDetails.jsx
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { Container, Card, Spinner } from "react-bootstrap";

const API_KEY = "9813ce01a72ca1bd2ae25f091898b1c7";
const IMG_PATH = "https://image.tmdb.org/t/p/w500/";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    axios
      .get(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`)
      .then((res) => setMovie(res.data))
      .catch((err) => console.error("Error fetching movie details:", err));
  }, [id]);

  if (!movie) {
    return (
      <Container className="text-center my-5">
        <Spinner animation="border" />
        <p>Loading movie...</p>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      <Card>
        <Card.Img variant="top" src={IMG_PATH + movie.poster_path} alt={movie.title} />
        <Card.Body>
          <Card.Title>{movie.title}</Card.Title>
          <Card.Text>{movie.overview}</Card.Text>
          <Card.Text><strong>Release Date:</strong> {movie.release_date}</Card.Text>
          <Card.Text><strong>Rating:</strong> {movie.vote_average}/10</Card.Text>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default MovieDetails;
