import { Link } from 'react-router-dom';
import { useCars } from '../context/CarContext.jsx';

function Home() {
  // Usamos el hook para obtener los autos del estado global
  const { inventory: featuredCars } = useCars();

  return (
    <main className="container page-margin mt-4 mb-5">
      <section className="hero-section text-center py-5">
        <h1>Encuentra tu Auto Perfecto</h1>
        <p className="lead">Explora nuestra colección de autos usados y nuevos.</p>
      </section>

      <section className="featured-cars py-4">
        <h2 className="text-center mb-4">Autos Destacados</h2>
        <div className="row">
          {featuredCars.map(car => (
            <div key={car.id} className="col-sm-6 col-md-4 mb-4">
              <div className="card h-100">
                <img src={car.image} className="card-img-top" alt={car.title} />
                <div className="card-body">
                  <h5 className="card-title">{car.title}</h5>
                  <p className="card-text">{car.price}</p>
                  <p className="card-text"><small className="text-muted">{car.km}</small></p>
                  <Link to={`/car/${car.id}`} className="btn btn-outline-primary">
                    Ver detalles
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;