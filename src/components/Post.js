function Post() {
  return (
    <div className="w3-col m7">
      <div className="w3-container w3-card w3-white w3-round w3-margin">
        <br />
        <img 
          src="https://www.w3schools.com/w3images/avatar2.png" 
          alt="Avatar" 
          className="w3-left w3-circle w3-margin-right" 
          style={{width:"60px"}}
        />
        <span className="w3-right w3-opacity">1 min</span>
        <h4>John Doe</h4>
        <br />
        <hr className="w3-clear" />
        <p>Este es mi primer post en React 👀</p>

        <button className="w3-button w3-theme-d1 w3-margin-bottom">
          👍 Like
        </button> 
        <button className="w3-button w3-theme-d2 w3-margin-bottom">
          💬 Comment
        </button> 
      </div>
    </div>
  );
}

export default Post;
