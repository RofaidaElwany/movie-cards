// src/components/MovieCard.jsx
import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

function MovieCard({ movie, imgPath }) {
  return (
    <Card style={{ width: "100%", minHeight: "400px" }} className="custom-card">
      <Card.Img variant="top" src={imgPath + movie.poster_path} alt={movie.title} />
      <Card.Body>
        <Card.Title>{movie.title}</Card.Title>
        <Card.Text>{movie.overview.slice(0, 80)}...</Card.Text>
        <Button as={Link} to={`/movie/${movie.id}`} variant="primary">
          View Details
        </Button>
        <Button as={Link} to={`/movie/${movie.id}`} variant="outline-light">
             View Details
        </Button>

      </Card.Body>
    </Card>
  );
}

export default MovieCard;
