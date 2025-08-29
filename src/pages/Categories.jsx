import { useEffect, useState } from "react";
import { Container, Row, Col, Accordion, Spinner } from "react-bootstrap";
import "./Categories.css";
import axios from "axios";

const IMG_PATH = "https://image.tmdb.org/t/p/w500";
const API_KEY = "9813ce01a72ca1bd2ae25f091898b1c7"; // مفتاحك الخاص

function Categories() {
  const [actionMovies, setActionMovies] = useState([]);
  const [romanticMovies, setRomanticMovies] = useState([]);
  const [comedyMovies, setComedyMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMovies() {
      try {
        const [actionRes, romanticRes, comedyRes] = await Promise.all([
          axios.get(`https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=28`),
          axios.get(`https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=10749`),
          axios.get(`https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=35`),
        ]);

        setActionMovies(actionRes.data.results);
        setRomanticMovies(romanticRes.data.results);
        setComedyMovies(comedyRes.data.results);
      } catch (error) {
        console.error("Error fetching categorized movies:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchMovies();
  }, []);

  const renderMovies = (movies) =>
    movies.length === 0 ? (
      <p>No movies found.</p>
    ) : (
      <Row className="mt-4">
        {movies.map((movie) => (
          <Col key={movie.id} md={3} sm={6} xs={12} className="mb-4">
            <div className="movie-card">
              <img
                src={IMG_PATH + movie.poster_path}
                alt={movie.title}
                className="img-fluid rounded"
                style={{ height: "300px", objectFit: "cover" }}
              />
              <h6 className="mt-2">{movie.title}</h6>
            </div>
          </Col>
        ))}
      </Row>
    );

  return (
    <div className="categories-page">
      <h2 className="categories-title">🎭 Choose Category</h2>

      <Container fluid>
        {loading ? (
          <div className="text-center">
            <Spinner animation="border" variant="light" />
          </div>
        ) : (
          <Accordion defaultActiveKey="0" alwaysOpen>
            <Accordion.Item eventKey="0">
              <Accordion.Header>Action</Accordion.Header>
              <Accordion.Body>{renderMovies(actionMovies)}</Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="1">
              <Accordion.Header>Romantic</Accordion.Header>
              <Accordion.Body>{renderMovies(romanticMovies)}</Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="2">
              <Accordion.Header>Comedy</Accordion.Header>
              <Accordion.Body>{renderMovies(comedyMovies)}</Accordion.Body>
            </Accordion.Item>
          </Accordion>
        )}
      </Container>

      <footer>
        <p>&copy; 2025 Movie App. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Categories;
