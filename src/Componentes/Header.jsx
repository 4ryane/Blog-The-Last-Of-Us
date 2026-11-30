
function Header({ paginaInicial = false, onNavigate }) {
  return (
    <header className="site-header">
      <nav className="container navbar">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            onNavigate?.('inicio');
          }}
          className="logo"
        >
          THE LAST OF US
        </a>

        {paginaInicial && (
          <ul className="nav-menu">
            <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('inicio'); }}>Início</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('artigo'); }}>Infectados</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('personagens'); }}>Personagens</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('faccoes'); }}>Facções</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('sobrevirus'); }}>O Vírus</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('musica'); }}>Trilha Sonora</a></li>
          </ul>
        )}
      </nav>
    </header>
  );
}

export default Header;
