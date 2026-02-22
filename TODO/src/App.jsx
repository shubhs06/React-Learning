import React from "react";
import { useState } from "react";
import { TodoListComp } from "./Components/TodoListComp";
import { InputCompo } from "./Components/InputCompo";
import { Header } from "./Components/Header";
import { Header2 } from "./Components/Header2";

const App = () => {
  const [state, setState] = useState("");
  const [tasks, setTasks] = useState([]);
  const eventHandler = (e) => {
    console.log(e.target.value);
    setState(e.target.value);
  };
  const submitHandler = (e) => {
    e.preventDefault();
    console.log(state);
    setTasks([...tasks, state]);
    console.log(tasks);
    setState("");
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <>
      <main className="bg-black text-white min-h-screen flex flex-col gap-10 items-center">
        <Header />
        <InputCompo
          submitHandler={submitHandler}
          state={state}
          eventHandler={eventHandler}
        />

        <Header2 />
        <TodoListComp tasks={tasks} deleteTask={deleteTask} />
      </main>
    </>
  );
};

export default App;
