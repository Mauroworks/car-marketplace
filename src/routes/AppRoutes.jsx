import { Navigate, Route, Routes } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import Header from '../components/Header';
import About from '../pages/About';
import Contact from '../pages/Contact';
import Home from '../pages/Home';

export default function AppRoutes() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <BottomNav />
    </>
  );
}