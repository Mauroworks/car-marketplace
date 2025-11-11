import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCars } from '../context/CarContext.jsx';

export default function CarList() {
  const { inventory } = useCars();
  const [filteredCars, setFilteredCars] = useState(inventory);
  const [filter, setFilter] = useState({ category: 'marca', value: '' });

  useEffect(() => {
    if (!filter.value) {
      setFilteredCars(inventory); // Si no hay valor en el filtro, muestra todos los autos.
      return;
    }

    const lowercasedValue = filter.value.toLowerCase();

    const result = inventory.filter((car) => {
      const carValue = car[filter.category];

      if (typeof carValue === 'string') {
        return carValue.toLowerCase().includes(lowercasedValue);
      }

      if (typeof carValue === 'number') {
        // Para año, buscamos una coincidencia exacta.
        return carValue.toString().includes(filter.value);
      }

      return false;
    });

    setFilteredCars(result);
  }, [filter, inventory]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilter((prev) => ({ ...prev, [name]: value }));
  };

  const clearFilter = () => {
    setFilter({ category: 'marca', value: '' });
  };

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-gray-800">Listado de Vehículos en Inventario</h1>

      {/* Controles de Filtro */}
      <div className="flex items-center gap-4 mb-4 p-4 bg-gray-50 rounded-lg shadow">
        <select name="category" value={filter.category} onChange={handleFilterChange} className="form-control w-48">
          <option value="marca">Marca</option>
          <option value="modelo">Modelo</option>
          <option value="año">Año</option>
        </select>
        <input type="text" name="value" placeholder={`Buscar por ${filter.category}...`} value={filter.value} onChange={handleFilterChange} className="form-control w-full" />
        <button onClick={clearFilter} className="btn btn-secondary">Limpiar</button>
      </div>

      <div className="overflow-x-auto relative shadow-md sm:rounded-lg">
        <table className="w-full text-sm text-left text-gray-500 border-collapse"> {/* Añadido border-collapse para que los bordes se vean bien */}
          <thead className="text-xs text-gray-100 uppercase bg-gray-800">
            <tr>
              <th scope="col" className="py-3 px-6 border border-gray-700">Marca</th> {/* Añadido border */}
              <th scope="col" className="py-3 px-6 border border-gray-700">Modelo</th> {/* Añadido border */}
              <th scope="col" className="py-3 px-6 border border-gray-700">Año</th> {/* Añadido border */}
              <th scope="col" className="py-3 px-6 border border-gray-700">Precio</th> {/* Añadido border */}
              <th scope="col" className="py-3 px-6 border border-gray-700">Kilometraje</th> {/* Añadido border */}
              <th scope="col" className="py-3 px-6 border border-gray-700">Descripción</th> {/* Añadido border */}
              <th scope="col" className="py-3 px-6 border border-gray-700">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredCars.map((car) => (
              <tr key={car.id} className="border-b odd:bg-white even:bg-gray-100 hover:bg-gray-200">
                <td className="py-4 px-6 border border-gray-200">{car.marca}</td> {/* Añadido border */}
                <td className="py-4 px-6 border border-gray-200">{car.modelo}</td> {/* Añadido border */}
                <td className="py-4 px-6 border border-gray-200">{car.año}</td> {/* Añadido border */}
                <td className="py-4 px-6 border border-gray-200">{car.price}</td> {/* Añadido border */}
                <td className="py-4 px-6 border border-gray-200">{car.km}</td> {/* Añadido border */}
                <td className="py-4 px-6 border border-gray-200">{car.descripcion}</td> {/* Añadido border */}
                <td className="py-4 px-6 border border-gray-200">
                  <Link to={`/car/${car.id}`} className="font-medium text-blue-600 hover:underline">Ver</Link>
                </td>
              </tr>
            ))}
            {filteredCars.length === 0 && (
              <tr>
                <td colSpan="7" className="text-center py-4">No se encontraron vehículos con ese criterio.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
