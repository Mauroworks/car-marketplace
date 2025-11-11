import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar.jsx';
import { CarProvider } from './context/CarContext.jsx';
import About from './pages/About.jsx';
import AddCar from './pages/AddCar';
import CarDetail from './pages/CarDetail.jsx';
import CarList from './pages/CarList';
import Contact from './pages/Contact.jsx';
import Home from './pages/Home';
import Wishlist from './pages/Wishlist.jsx';

function App() {
  return (
    <Router>
      <CarProvider>
        {/* Navbar se renderiza en todas las páginas */}
        <Navbar />
        {/* El contenido principal de la página cambia según la ruta */}
        <main className="container mx-auto p-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/add-car" element={<AddCar />} />
            <Route path="/car-list" element={<CarList />} />
            {/* Rutas para detalle y lista de deseos */}
            <Route path="/car/:carId" element={<CarDetail />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
      </CarProvider>
    </Router>
  )
}

export default App
