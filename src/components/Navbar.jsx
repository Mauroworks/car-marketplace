import { useState } from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Función para determinar las clases del enlace activo
  const getLinkClass = ({ isActive }) => {
    const baseClasses = "px-3 py-2 rounded-md text-sm font-medium";
    if (isActive) {
      return `${baseClasses} bg-gray-900 text-white`;
    }
    return `${baseClasses} text-gray-700 hover:bg-gray-700 hover:text-white`;
  };

  return (
    <nav className="bg-gray-100 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="relative flex items-center justify-between h-16">
          {/* Logo o Marca */}
          <NavLink className="text-xl font-bold text-gray-800" to="/">
          Mercado de Autos
        </NavLink>

          {/* Menú de escritorio */}
          <div className="hidden sm:flex sm:items-center sm:ml-6">
            <div className="flex space-x-4">
              <NavLink to="/" className={getLinkClass} end>
                Inicio
              </NavLink>
              <NavLink to="/add-car" className={getLinkClass}>
                Agregar Vehículo
              </NavLink>
              <NavLink to="/car-list" className={getLinkClass}>
                Listado
              </NavLink>
              <NavLink to="/wishlist" className={getLinkClass}>
                Favoritos
              </NavLink>
              <NavLink to="/about" className={getLinkClass}>
                Quiénes Somos
              </NavLink>
              <NavLink to="/contact" className={getLinkClass}>
                Contacto
              </NavLink>
            </div>
          </div>

          {/* Botón de menú móvil */}
          <div className="sm:hidden">
            <button onClick={() => setIsOpen(!isOpen)} type="button" className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white" aria-controls="mobile-menu" aria-expanded="false">
              <span className="sr-only">Abrir menú principal</span>
              {/* Icono de hamburguesa */}
              <svg className={`${isOpen ? 'hidden' : 'block'} h-6 w-6`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
              {/* Icono de X */}
              <svg className={`${isOpen ? 'block' : 'hidden'} h-6 w-6`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
        </div>
      </div>

      {/* Menú móvil */}
      <div className={`${isOpen ? 'block' : 'hidden'} sm:hidden`} id="mobile-menu">
        <div className="px-2 pt-2 pb-3 space-y-1">
          <NavLink to="/" className={getLinkClass} end>Inicio</NavLink>
          <NavLink to="/add-car" className={getLinkClass}>Agregar Vehículo</NavLink>
          <NavLink to="/car-list" className={getLinkClass}>Listado</NavLink>
          <NavLink to="/wishlist" className={getLinkClass}>Favoritos</NavLink>
          <NavLink to="/about" className={getLinkClass}>Quiénes Somos</NavLink>
          <NavLink to="/contact" className={getLinkClass}>Contacto</NavLink>
        </div>
      </div>
    </nav>
  );
}
