import { useNavigate, useParams } from 'react-router-dom';
import { useCars } from '../context/CarContext.jsx';

export default function CarDetail() {
  const { carId } = useParams();
  const navigate = useNavigate();
  const { getCarById, addToWishlist, wishlist } = useCars();

  const car = getCarById(carId);

  if (!car) {
    return (
      <div className="text-center mt-10">
        <h2 className="text-2xl font-bold">Vehículo no encontrado</h2>
        <p>El vehículo que buscas no está disponible o no existe.</p>
      </div>
    );
  }

  const handleAddToWishlist = () => {
    addToWishlist(car.id);
    // Opcional: podrías navegar a la wishlist después de agregarlo. Por ahora, solo actualizamos la UI.
    // navigate('/wishlist');
  };

  const isCarInWishlist = wishlist.some(item => item.id === car.id);

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <img src={car.image} alt={car.title} className="w-full h-80 object-cover" />
        <div className="p-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">{car.title}</h1>
          <p className="text-2xl text-blue-600 font-semibold mb-4">{car.price}</p>
          
          <div className="grid grid-cols-2 gap-4 mb-4 text-gray-700">
            <p><strong>Marca:</strong> {car.marca}</p>
            <p><strong>Modelo:</strong> {car.modelo}</p>
            <p><strong>Año:</strong> {car.año}</p>
            <p><strong>Kilometraje:</strong> {car.km}</p>
          </div>

          <p className="text-gray-600 mb-6">{car.descripcion}</p>

          <button onClick={handleAddToWishlist} disabled={isCarInWishlist} className="btn btn-primary w-full disabled:bg-gray-400 disabled:cursor-not-allowed">
            {isCarInWishlist ? 'Ya está en tus favoritos' : 'Marcar como posible compra'}
          </button>
        </div>
      </div>
    </div>
  );
}