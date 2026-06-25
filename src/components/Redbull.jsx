import redbull from "../assets/images.png";
import "../styles/testStyle.css";
function Redbull() {
  return (
    <div className="redbull-container">
      <img
        src={redbull}
        width:"80%",
        maxWidth:"700px"
        alt="Redbull"
        style={{ padding: "10px" }}
      />
    </div>
  );
}

export default Redbull;