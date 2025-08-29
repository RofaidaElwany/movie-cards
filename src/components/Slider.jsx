import { Carousel } from "react-bootstrap";
import "./Slider.css"; // هننشئ هذا الملف للتنسيق الخاص

function Slider() {
  return (
    <div className="slider-wrapper">
      <Carousel fade>
        <Carousel.Item>
          <img
            className="d-block w-100"
            src="https://image.tmdb.org/t/p/original/9PFonBhy4cQy7Jz20NpMygczOkv.jpg"
            alt="Avatar"
          />
          <Carousel.Caption>
            <h3>Avatar: The Way of Water</h3>
            <p>Return to Pandora for a breathtaking underwater adventure.</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100"
            src="https://image.tmdb.org/t/p/original/r2J02Z2OpNTctfOSN1Ydgii51I3.jpg"
            alt="John Wick"
          />
          <Carousel.Caption>
            <h3>John Wick 4</h3>
            <p>The fight for freedom continues in a global war.</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100"
            src="https://image.tmdb.org/t/p/original/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg"
            alt="Ant-Man"
          />
          <Carousel.Caption>
            <h3>Ant-Man and the Wasp</h3>
            <p>Discover the quantum realm like never before.</p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>
    </div>
  );
}

export default Slider;
