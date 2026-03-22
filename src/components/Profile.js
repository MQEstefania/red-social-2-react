function Profile() {
  return (
    <div className="w3-col m3">
      <div className="w3-card w3-round w3-white">
        <div className="w3-container">
          <h4 className="w3-center">My Profile</h4>
          <p className="w3-center">
            <img 
              src="https://www.w3schools.com/w3images/avatar3.png" 
              className="w3-circle" 
              style={{width: "100px"}} 
              alt="avatar"
            />
          </p>
          <hr />
          <p>Diseñadora</p>
          <p>Colombia</p>
        </div>
      </div>
    </div>
  );
}

export default Profile;