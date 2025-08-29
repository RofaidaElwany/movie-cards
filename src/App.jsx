// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import AppNavbar from "./components/Navbar";
import Categories from "./pages/Categories";
import CategoryMovies from "./pages/CategoryMovies";
import Login from "./pages/Login";
import Register from "./pages/Register";




function App() {
  return (
    <Router>
      <AppNavbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/login" element={<Login />} />
        <Route path="/categories/:genreId" element={<CategoryMovies />} />  
        <Route path="/register" element={<Register />} />
      </Routes>
    </Router>
  );
}

export default App;
