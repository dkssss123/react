import React from "react";
import AddTodo from "./components/AddTodo";
import Todos from "./components/Todos";

function App() {
  return (
    <>
      <h2>Redux Toolkit Todo</h2>
      <AddTodo />
      <Todos />
    </>
  );
}

export default App;