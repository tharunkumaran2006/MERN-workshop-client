import logo from './logo.svg';
import './App.css';
import { useState } from "react";

function App() {
  const [tapp, settapp] = useState([]);
  return (
    <div classname="App" align="center" >
      <h2>My ToDo App</h2>
      <input
        type="text"
        placeholder="Enter a task"
        style={{
          padding:"10px",
          width:"300px",
          borderRadius:"5px",
          border:"1px solid #ccc"
        }}
      />
      <button
        style={{
          padding:"10px 15px",
          borderRadius: "5px",
          border: "none",
          background: "#cc941dff",
          color:"#fff",
          cursor:"pointer",
          marginleft:"10px"
        }}
      >
      ADD TASK
      </button>
    </div>
  );
}

export default App;
