import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import NotesApp from "./MainFile";

function App() {
  const [count, setCount] = useState(0);

  return <NotesApp />;
}

export default App;
