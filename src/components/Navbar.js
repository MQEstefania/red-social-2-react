function Navbar() {
  return (
    <div className="w3-top">
      <div className="w3-bar w3-theme-d2 w3-left-align w3-large">

        {/* Botón menú (no funcional por ahora) */}
        <a href="#" className="w3-bar-item w3-button w3-hide-medium w3-hide-large w3-right w3-padding-large">
          <i className="fa fa-bars"></i>
        </a>

        {/* Logo */}
        <a href="#" className="w3-bar-item w3-button w3-padding-large w3-theme-d4">
          <i className="fa fa-home w3-margin-right"></i>Contacto Global
        </a>

        {/* Iconos */}
        <a href="#" className="w3-bar-item w3-button w3-hide-small w3-padding-large">
          <i className="fa fa-globe"></i>
        </a>

        <a href="#" className="w3-bar-item w3-button w3-hide-small w3-padding-large">
          <i className="fa fa-user"></i>
        </a>

        <a href="#" className="w3-bar-item w3-button w3-hide-small w3-padding-large">
          <i className="fa fa-envelope"></i>
        </a>

        {/* Notificaciones */}
        <div className="w3-dropdown-hover w3-hide-small">
          <button className="w3-button w3-padding-large">
            <i className="fa fa-bell"></i>
            <span className="w3-badge w3-right w3-small w3-green">3</span>
          </button>

          <div className="w3-dropdown-content w3-card-4 w3-bar-block" style={{width:"300px"}}>
            <a href="#" className="w3-bar-item w3-button">Nueva solicitud</a>
            <a href="#" className="w3-bar-item w3-button">Publicación nueva</a>
            <a href="#" className="w3-bar-item w3-button">Le gustó tu post</a>
          </div>
        </div>

        {/* Avatar */}
        <a href="#" className="w3-bar-item w3-button w3-hide-small w3-right w3-padding-large">
          <img 
            src="https://www.w3schools.com/w3images/avatar6.png"
            className="w3-circle"
            style={{height:"23px", width:"23px"}}
            alt="avatar"
          />
        </a>

      </div>
    </div>
  );
}

export default Navbar;