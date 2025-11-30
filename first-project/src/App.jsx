import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Services from "./components/Services.jsx";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="text-6xl">Welcome To React Js</div>
      <div className="w-full flex p-5 gap-3 flex-wrap justify-center">
        <Services color="bg-green-500" />
        <Services color="bg-yellow-500" />
        <Services color="bg-blue-500" />
        <Services color="bg-gray-500" />
      </div>
    </>
  );
}

export default App;
