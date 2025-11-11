import { NavLink } from 'react-router-dom';

export default function BottomNav() {
  // Esta función determina la clase del enlace. Si está activo, añade 'text-primary'.
  const getLinkClass = ({ isActive }) => {
    return isActive ? 'btn text-primary' : 'btn';
  };

  return (
    <nav className="navbar fixed-bottom bg-light bottom-nav">
      <div className="container-fluid d-flex justify-content-around">
        <NavLink to="/" className={getLinkClass} end>
          <i className="bi bi-house-door-fill fs-4"></i>
          <span>Inicio</span>
        </NavLink>
        <NavLink to="/about" className={getLinkClass}>
          <i className="bi bi-people-fill fs-4"></i>
          <span>Quiénes Somos</span>
        </NavLink>
        <NavLink to="/contact" className={getLinkClass}>
          <i className="bi bi-envelope-fill fs-4"></i>
          <span>Contacto</span>
        </NavLink>
      </div>
    </nav>
  );
}