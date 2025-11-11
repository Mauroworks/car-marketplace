import { createContext, useContext, useState } from 'react';
import hondacivic2023 from '../assets/images/hondacivic2023.jpeg';
import toyotaCamry2022 from '../assets/images/toyotacamry2022.jpeg';
import volkswagengolf2021 from '../assets/images/volkswagengolf2021.jpeg';

// 1. Crear el Contexto
// Este es el objeto que los componentes usarán para acceder a los datos.
const CarContext = createContext();
const initialCars = [
  {
    id: 1,
    title: 'Toyota Camry 2022',
    marca: 'Toyota',
    modelo: 'Camry',
    año: 2022,
    price: 'USD 25,000',
    km: '48,000 km',
    descripcion: 'Un sedán confiable y elegante, perfecto para la ciudad y carretera.',
    image: toyotaCamry2022,
  },
  {
    id: 2,
    title: 'Honda Civic 2023',
    marca: 'Honda',
    modelo: 'Civic',
    año: 2023,
    price: 'USD 28,500',
    km: '15,000 km',
    descripcion: 'Conocido por su eficiencia de combustible y manejo deportivo.',
    image: hondacivic2023,
  },
  {
    id: 3,
    title: 'Volkswagen Golf 2021',
    marca: 'Volkswagen',
    modelo: 'Golf',
    año: 2021,
    price: 'USD 20,000',
    km: '60,000 km',
    descripcion: 'Un hatchback versátil y divertido de conducir.',
    image: volkswagengolf2021,
  },
];
// 2. Crear el Proveedor del Contexto
// Este componente envolverá a nuestra aplicación y proveerá el estado.
export function CarProvider({ children }) {
  const [inventory, setInventory] = useState(initialCars);
  const [wishlist, setWishlist] = useState([]);

  const addCar = (car) => {
    // Usamos un ID basado en timestamp para mayor unicidad
    const newCar = { ...car, id: Date.now() };
    setInventory((prevInventory) => [...prevInventory, newCar]);
  };

  const addToWishlist = (carId) => {
    const carToAdd = inventory.find((car) => car.id === carId);
    if (carToAdd) {
      setWishlist((prev) => [...prev, carToAdd]);
      setInventory((prev) => prev.filter((car) => car.id !== carId));
    }
  };

  const removeFromWishlist = (carId) => {
    const carToRemove = wishlist.find((car) => car.id === carId);
    if (carToRemove) {
      setInventory((prev) => [...prev, carToRemove]);
      setWishlist((prev) => prev.filter((car) => car.id !== carId));
    }
  };

  const getCarById = (carId) => {
    const allCars = [...inventory, ...wishlist];
    return allCars.find((car) => car.id === parseInt(carId));
  };

  const value = { inventory, wishlist, addCar, addToWishlist, removeFromWishlist, getCarById };

  return <CarContext.Provider value={value}>{children}</CarContext.Provider>;
}

// 3. Crear un Hook personalizado para consumir el contexto fácilmente.
export function useCars() {
  return useContext(CarContext);
}