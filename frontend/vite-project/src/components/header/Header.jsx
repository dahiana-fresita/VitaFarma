import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

export default function Header() {
  const { user, logout } = useContext(AuthContext);

  return (
    <header className="header">
      <div className="top-bar">
        <p>¡Bienvenido a la Farmacia!💊</p>
      </div>

      <div className="main-bar">
        <div className="logo">
          <Link className="logo" to="/">VitaFarma 🍃</Link>
        </div>

        <div className="search-container">
          <input
            type="text"
            placeholder="Buscar productos, marcas o categorías..."
          />
          <button>🔍</button>
        </div>

        <div className="user-section">
<<<<<<< Updated upstream
          <i class="fa-solid fa-user"></i>
          <a href="/IniciarSesion" className='titulo-cuenta'>Mi cuenta </a>
          <i className="fas fa-shopping-cart"></i>
          <a href="/Carrito">Ver Carrito</a>
          
=======
          {!user ? (
            <Link to="/IniciarSesion" className="titulo-cuenta">Mi cuenta</Link>
          ) : (
            <button onClick={logout} className="titulo-cuenta">Cerrar sesión</button>
          )}
          <Link to="/Carrito">Ver Carrito</Link>
>>>>>>> Stashed changes
        </div>
      </div>
      <nav className="category-bar">
<<<<<<< Updated upstream
        <a href="#">Medicamentos 👨🏻‍⚕️</a>
        <a href="/CuidadoPersonal">Cuidado Personal 🛁</a>
        <a href="#">Nutrición 🥗</a>
        <a href="#">Ofertas 💲</a>
        <a href="#">Higiene 💦</a>
        <a href="/Productos">Productos 🧴</a>
      </nav>
    </header>

  
  
  )
}
=======
        <Link to="#">Medicamentos 👨🏻‍⚕️</Link>
        <Link to="/CuidadoPersonal">Cuidado Personal 🛁</Link>
        <Link to="#">Nutrición 🥗</Link>
        <Link to="#">Ofertas 💲</Link>
        <Link to="#">Higiene 💦</Link>
        <Link to="/Productos">Productos 🧴</Link>
      </nav>
    </header>
  );
}
>>>>>>> Stashed changes
