import { useAuthContext } from '../context/AuthContext';
import './Header.css'
import Nav from './Nav';
import SearchBar from './Search';
import { Link } from 'react-router-dom';
function Header() {
  const { user, logout } = useAuthContext();

  const isLogged = !!user;
  const isAdmin = user?.rol ==='admin';
  return (
    <main style={{ padding: "20px" }}>
      <div className="banner">
        <h1>Ventas por Doquier</h1>
        <p>Bienvenidos a nuestra página de ventas</p>
      </div>
      <Nav />
      <div className="flex items-center gap-3 md:gap-4">
          {/* Barra de Busqueda */}
          <SearchBar />
          {/* Verifica si alguien esta logeado */}
          {isLogged ? (
            <>
              {/* Si es admin, hacer el nombre clickeable, si no, solo texto */}
              {isAdmin ? (
                <Link 
                  to="/admin" 
                  className="hidden md:inline text-sm font-medium text-[#333] hover:underline transition-all duration-200 cursor-pointer"
                >
                  Hola, {user.name}
                </Link>
              ) : (
                <span className="hidden md:inline text-sm font-medium text-[#333]">
                  Hola, {user.name}
                </span>
              )}
              
              <button 
                onClick={logout} 
                className="hidden md:flex justify-center rounded-md border border-white bg-black px-3 py-1.5 text-sm font-semibold text-white hover:bg-[#333] transition-colors duration-200"
              >
                Cerrar Sesión
              </button>
            </>
          ) : (
            <Link to="/login" className="hidden md:block">
              <button className="flex justify-center rounded-md border border-white bg-black px-3 py-1.5 text-sm font-semibold text-white hover:bg-[#333] transition-colors duration-200">
                Ingresá
              </button>
            </Link>
          )}
        </div>
    </main>
  );
}
export default Header;