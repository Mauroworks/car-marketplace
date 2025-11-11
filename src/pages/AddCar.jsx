import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCars } from '../context/CarContext.jsx';

export default function AddCar() {
  const { addCar } = useCars();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    marca: '',
    modelo: '',
    año: '',
    price: '',
    km: '',
    descripcion: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Creamos el objeto final para el contexto
    const carToAdd = {
      ...formData,
      title: `${formData.marca} ${formData.modelo}`,
      // Asignamos una imagen genérica por ahora
      image: 'https://via.placeholder.com/300x200?text=Nuevo+Auto',
    };
    addCar(carToAdd);
    // Redirigimos al usuario a la lista de autos
    navigate('/car-list');
  };

  return (
    <div>
      <h1 className="mb-4">Agregar Nuevo Vehículo</h1>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="marca" className="form-label">Marca</label>
          <input type="text" className="form-control" id="marca" name="marca" value={formData.marca} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label htmlFor="modelo" className="form-label">Modelo</label>
          <input type="text" className="form-control" id="modelo" name="modelo" value={formData.modelo} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label htmlFor="año" className="form-label">Año</label>
          <input type="number" className="form-control" id="año" name="año" value={formData.año} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label htmlFor="price" className="form-label">Precio (USD)</label>
          <input type="text" className="form-control" id="price" name="price" value={formData.price} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label htmlFor="km" className="form-label">Kilometraje</label>
          <input type="text" className="form-control" id="km" name="km" value={formData.km} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label htmlFor="descripcion" className="form-label">Descripción</label>
          <textarea className="form-control" id="descripcion" name="descripcion" rows="3" value={formData.descripcion} onChange={handleChange}></textarea>
        </div>
        <button type="submit" className="btn btn-primary">Agregar Vehículo</button>
      </form>
    </div>
  );
}
