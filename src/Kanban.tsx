import { useState, useEffect, type JSX } from "react";

interface TaskProps {
  taskName: string;
  setTasks: React.Dispatch<
    React.SetStateAction<
      {
        name: string;
        stage: number;
      }[]
    >
  >;
}

interface PanelProps {
  tasks: { name: string; stage: number }[];
  setTasks: React.Dispatch<
    React.SetStateAction<
      {
        name: string;
        stage: number;
      }[]
    >
  >;
}

const Task = ({ taskName, setTasks }: TaskProps) => {
  return (
    <div className="flex gap-4 justify-start items-center">
      <p className="mr-10">{taskName}</p>
      <button
        onClick={() => {
          setTasks((prevTasks) => {
            const arr = [...prevTasks];
            const element = arr.find((task) => task.name === taskName);
            if (element && element.stage > 0) element.stage -= 1;
            return arr;
          });
        }}
        className="w-10 bg-white rounded-2xl p-1 cursor-pointer"
      >
        {"<"}
      </button>
      <button
        onClick={() => {
          setTasks((prevTasks) => {
            const arr = [...prevTasks];
            const element = arr.find((task) => task.name === taskName);
            // console.log("@@element", element);
            if (element && element.stage < 2) element.stage += 1;
            return arr;
          });
        }}
        className="w-10 bg-white rounded-2xl p-1 cursor-pointer"
      >
        {">"}
      </button>
    </div>
  );
};

const Panel = ({ tasks, setTasks }: PanelProps) => {
  return (
    <div className="border-2 border-gray-300 w-1/4 h-125 bg-gray-200 p-2 flex flex-col gap-4">
      {tasks.map((task) => (
        <Task key={task.name} taskName={task.name} setTasks={setTasks} />
      ))}
    </div>
  );
};

const Kanban = (): JSX.Element => {
  const [tasks, setTasks] = useState([
    { name: "task 0", stage: 0 },
    { name: "task 1", stage: 0 },
    { name: "task 2", stage: 0 },
  ]);

  useEffect(() => {
    console.log("@@tasks", tasks);
  }, [tasks]);

  const panels = ["To Do", "In Progress", "Done"];

  return (
    <div className="p-10 flex gap-8">
      {panels.map((panel, index) => (
        <Panel
          key={index}
          tasks={tasks.filter((task) => task.stage === index)}
          setTasks={setTasks}
        />
      ))}
    </div>
  );
};

export default Kanban;
