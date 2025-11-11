import { Link } from 'react-router-dom';
import { useCars } from '../context/CarContext.jsx';

export default function Wishlist() {
  const { wishlist, removeFromWishlist } = useCars();

  if (wishlist.length === 0) {
    return (
      <div className="text-center mt-10">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Mis Posibles Compras</h1>
        <p className="text-gray-600">Aún no has marcado ningún vehículo como posible compra.</p>
        <Link to="/car-list" className="btn btn-primary mt-4">Explorar inventario</Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Mis Posibles Compras</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {wishlist.map(car => (
          <div key={car.id} className="card h-100">
            <img src={car.image} className="card-img-top" alt={car.title} />
            <div className="card-body d-flex flex-column">
              <h5 className="card-title">{car.title}</h5>
              <p className="card-text">{car.price}</p>
              <div className="mt-auto">
                <Link to={`/car/${car.id}`} className="btn btn-outline-primary w-100 mb-2">Ver detalles</Link>
                <button onClick={() => removeFromWishlist(car.id)} className="btn btn-outline-danger w-100">
                  Quitar de la lista
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}