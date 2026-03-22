function LeftSidebar() {
  return (
    <div className="w3-col m3">

      {/* PERFIL */}
      <div className="w3-card w3-round w3-white">
        <div className="w3-container">
          <h4 className="w3-center">Mi Perfil</h4>
          <p className="w3-center">
            <img 
              src="https://www.w3schools.com/w3images/avatar6.png"
              className="w3-circle"
              style={{width:"100px"}}
              alt="avatar"
            />
          </p>
          <hr />
          <p>✏️ Historiadora</p>
          <p>🏠 Medellín - Colombia</p>
          <p>🎂 Abril 1, 1988</p>
        </div>
      </div>

      <br />

      {/* ACORDEÓN (solo visual) */}
      <div className="w3-card w3-round">
        <div className="w3-white">

          <button className="w3-button w3-block w3-theme-l1 w3-left-align">
            Mis grupos
          </button>
          <div className="w3-container">
            <p>Some text..</p>
          </div>

          <button className="w3-button w3-block w3-theme-l1 w3-left-align">
            Mis eventos
          </button>
          <div className="w3-container">
            <p>Some other text..</p>
          </div>

          <button className="w3-button w3-block w3-theme-l1 w3-left-align">
            Mis fotos
          </button>

          {/* IMÁGENES */}
          <div className="w3-row-padding">
            <div className="w3-half">
              <img src="https://www.w3schools.com/w3images/lights.jpg" style={{width:"100%"}} alt="" />
            </div>
            <div className="w3-half">
              <img src="https://www.w3schools.com/w3images/nature.jpg" style={{width:"100%"}} alt="" />
            </div>
            <div className="w3-half">
              <img src="https://www.w3schools.com/w3images/mountains.jpg" style={{width:"100%"}} alt="" />
            </div>
            <div className="w3-half">
              <img src="https://www.w3schools.com/w3images/forest.jpg" style={{width:"100%"}} alt="" />
            </div>
          </div>

        </div>
      </div>

      <br />

      {/* INTERESES */}
      <div className="w3-card w3-round w3-white">
        <div className="w3-container">
          <p>Intereses</p>
          <p>
            <span className="w3-tag w3-small w3-theme-d5">Artes</span>
            <span className="w3-tag w3-small w3-theme-d4">Teatro</span>
            <span className="w3-tag w3-small w3-theme-d3">Amigos</span>
            <span className="w3-tag w3-small w3-theme-d2">Comidas</span>
            <span className="w3-tag w3-small w3-theme-d1">Lectura</span>
            <span className="w3-tag w3-small w3-theme">Viajes</span>
            <span className="w3-tag w3-small w3-theme">Atardeceres</span>
          </p>
        </div>
      </div>

      <br />

      {/* ALERTA */}
      <div className="w3-container w3-round w3-theme-l4 w3-border w3-margin-bottom">
        <p><strong>Hey!</strong></p>
        <p>La gente está mirando tu perfil.</p>
      </div>

    </div>
  );
}

export default LeftSidebar;