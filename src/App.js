import Navbar from "./components/Navbar";
import LeftSidebar from "./components/LeftSidebar";
import Feed from "./components/Feed";
import RightSidebar from "./components/RightSidebar";

function App() {
  return (
    <div className="w3-theme-l5">

      <Navbar />

      <div className="w3-container w3-content" style={{maxWidth:"1400px", marginTop:"80px"}}>
        <div className="w3-row">

          <LeftSidebar />
          <Feed />
          <RightSidebar />

        </div>
      </div>

    </div>
  );
}

export default App;
