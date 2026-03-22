function Feed() {
  return (
    <div className="w3-col m7">

      {/* Crear post */}
      <div className="w3-row-padding">
        <div className="w3-col m12">
          <div className="w3-card w3-round w3-white">
            <div className="w3-container w3-padding">
              <h6 className="w3-opacity">¿Qué estás pensando?</h6>
              <p className="w3-border w3-padding">State: I feel happy</p>
              <button className="w3-button w3-theme">
                ✏️ Post
              </button> 
            </div>
          </div>
        </div>
      </div>

      {/* POST 1 */}
      <div className="w3-container w3-card w3-white w3-round w3-margin">
        <br />
        <img 
          src="https://www.w3schools.com/w3images/avatar6.png"
          className="w3-left w3-circle w3-margin-right"
          style={{width:"60px"}}
          alt="avatar"
        />
        <span className="w3-right w3-opacity">1 min</span>
        <h4>Estefanía Montoya</h4>
        <br />
        <hr className="w3-clear" />
        <p>
          Un viaje increíble a las montañas, el paisaje era espectacular. ¡Recomiendo este lugar a todos!
        </p>

        <div className="w3-row-padding">
          <div className="w3-half">
            <img src="https://www.w3schools.com/w3images/lights.jpg" style={{width:"100%"}} alt="" />
          </div>
          <div className="w3-half">
            <img src="https://www.w3schools.com/w3images/nature.jpg" style={{width:"100%"}} alt="" />
          </div>
        </div>
        <br />

        <button className="w3-button w3-theme-d1 w3-margin-bottom">💜 Like</button>
        <button className="w3-button w3-theme-d2 w3-margin-bottom">💬 Comment</button>
      </div>

      {/* POST 2 */}
      <div className="w3-container w3-card w3-white w3-round w3-margin">
        <br />
        <img 
          src="https://www.w3schools.com/w3images/avatar3.png"
          className="w3-left w3-circle w3-margin-right"
          style={{width:"60px"}}
          alt="avatar"
        />
        <span className="w3-right w3-opacity">16 min</span>
        <h4>Carlos Mendoza</h4>
        <br />
        <hr className="w3-clear" />
        <p>El acta de constitución de esa primera Convivir fue aprobada el 5 de marzo de 1995, en un 
        Consejo Comunal de Gobierno celebrado en el auditorio de Comfama de La Ceja, donde Uribe dijo,
        entre otras cosas, lo siguiente: “Espero que sea un gran modelo experimental para el resto de Antioquia”. 
        Además de La Ceja, la Convivir del Oriente iba a funcionar en Guarne, El Carmen, Marinilla, 
        Santuario, San Vicente, El Retiro, La Unión y Rionegro, siendo este último municipio el epicentro 
        de su radio de acción: “Por ser la sede del aeropuerto, de importantes empresas y donde 
        próximamente empezará a operar la zona franca”.
        Según El Mundo, esta sería la tarea básica de la primera Convivir del país: 
        “Suministrar información y ayudar con las labores de inteligencia a los jueces de la República y
        las autoridades milit4res y de policí4”..</p>

        <button className="w3-button w3-theme-d1 w3-margin-bottom">💜 Like</button>
        <button className="w3-button w3-theme-d2 w3-margin-bottom">💬 Comment</button>
      </div>

        {/* POST 3 */}
            <div className="w3-container w3-card w3-white w3-round w3-margin">
                <br />
                <img 
                src="https://www.w3schools.com/w3images/avatar5.png"
                className="w3-left w3-circle w3-margin-right"
                style={{width:"60px"}}
                alt="avatar"
                />
                <span className="w3-right w3-opacity">16 min</span>
                <h4>Melissa Rúa</h4>
                <br />
                <hr className="w3-clear" />
                <p>Tienen que visitar este sitio.¡Es increíble!</p>
            <div className="w3-row-padding">
                <div className="w3-half">
                    <img src="https://www.w3schools.com/w3images/nature.jpg" style={{width:"100%"}} alt="" />
                </div>
            </div>
                <br />

                <button className="w3-button w3-theme-d1 w3-margin-bottom">💜 Like</button>
                <button className="w3-button w3-theme-d2 w3-margin-bottom">💬 Comment</button>
            </div>

    </div>
    
  );
}

export default Feed;