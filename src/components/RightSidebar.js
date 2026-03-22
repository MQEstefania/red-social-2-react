function RightSidebar() {
  return (
    <div className="w3-col m2">

      <div className="w3-card w3-round w3-white w3-center">
        <div className="w3-container">
          <p>Evento</p>
          <img 
            src="https://www.w3schools.com/w3images/forest.jpg" 
            style={{width:"100%"}} 
            alt="evento"
          />
          <p><strong>Viaje</strong></p>
          <p>Viernes 15:00</p>
        </div>
      </div>

      <br />

      <div className="w3-card w3-round w3-white w3-center">
        <div className="w3-container">
          <p>Solicitud de amistad</p>
          <img 
            src="https://www.w3schools.com/w3images/avatar2.png" 
            style={{width:"50%"}} 
            alt="amigo"
          />
          <p>César Gallo</p>
        </div>
      </div>

    </div>
  );
}

export default RightSidebar;