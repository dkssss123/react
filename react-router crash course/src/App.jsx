import { useState } from "react";
import "./App.css";

import Header from "./Components/Header/Header";
import Footer from "./Components/Footer/Footer";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Header />
      
      <div className="p-6">
        <h1>Welcome to the App</h1>
      </div>

      <Footer />
    </>
  );
}

export default App;