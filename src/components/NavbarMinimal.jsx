import '../css/NavbarMinimal.css';


const NavbarMinimal = () => {
  return (
    <nav className="navbar-minimal">
      <div className="nav-left">
        
        <h1 className="brand">REDDION</h1>
      </div>
      <ul className="nav-links">
        <li><a href="#home">Inicio</a></li>
        <li><a href="#productos">Productos</a></li>
        <li><a href="#contacto">Contacto</a></li>
      </ul>
    </nav>
  );
};

export default NavbarMinimal;
