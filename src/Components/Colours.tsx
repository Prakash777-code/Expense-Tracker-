import { useState } from "react";

function ChangeColour() {
  let [colour, setColour] = useState("");

  return (
    <div style={{ backgroundColor: colour, height: "100vh" }}>
      <button onClick={() => setColour("red")} style={{ borderRadius: "20%", backgroundColor:"red", margin:"8px" }}>
        Red
      </button>
      <button onClick={() => setColour("blue")} style={{ borderRadius: "20%", backgroundColor:"blue", margin:"8px" }}>
        Blue
      </button>
      <button
        onClick={() => setColour("green")}
        style={{ borderRadius: "20%", backgroundColor:"green", margin:"8px" }}
      >
        Green
      </button>
      <button
        onClick={() => setColour("yellow")}
        style={{ borderRadius: "20%", backgroundColor:"yellow", margin:"8px" }}
      >
        Yellow
      </button>
      <button onClick={() => setColour("pink")} style={{ borderRadius: "20%", backgroundColor:"pink", margin:"8px" }}>
        Pink
      </button>
      <button
        onClick={() => setColour("black")}
        style={{ borderRadius: "20%", backgroundColor:"black" , margin:"8px", color:"white"}}
      >
        Black
      </button>
      <button
        onClick={() => setColour("orange")}
        style={{ borderRadius: "20%", backgroundColor:"orange" , margin:"8px"}}
      >
        Orange
      </button>
    </div>
  );
}

export default ChangeColour;
