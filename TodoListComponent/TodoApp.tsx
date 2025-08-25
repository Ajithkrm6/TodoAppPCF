import { Checkbox } from "@fluentui/react-components";
import React, { useState, useEffect } from "react";

export interface Todo {
  task: string;
  id: number;
  taskCompleted: boolean;
}
export interface TodoAppProps {
  task: Todo[];
  onChange: (tasks: Todo[]) => void;
}

export const TodoApp: React.FC<TodoAppProps> = ({ task, onChange }) => {
  const [tasks, setTasks] = useState<Todo[]>([]);
  const [inputVal, setInputVal] = useState<string>("");

  useEffect(() => {
    setTasks(task);
    console.log("task sync", task);
  }, [task]);

  const addTask = () => {
    if (inputVal.trim() !== "") {
      const newTask = [
        ...tasks,
        { task: inputVal, id: Date.now(), taskCompleted: false },
      ];
      setTasks(newTask);
      setInputVal("");
      onChange(newTask);
    }
  };
  const deleteTask = (id: number) => {
    let deletedTask = tasks.filter((task) => task.id !== id);

    setTasks(deletedTask);
    onChange(deletedTask);
  };

  const toggleTaskCompleted = (id: number) => {
    let updatedTask = tasks.map((task) =>
      task.id === id ? { ...task, taskCompleted: !task.taskCompleted } : task
    );
    setTasks(updatedTask);
    onChange(updatedTask);
  };

  return (
    <div>
      <h1>This is a simple Todo App</h1>
      <div>
        <input
          type="text"
          value={inputVal}
          placeholder="your Task here"
          onChange={(e) => setInputVal(e.target.value)}
        />
        <button onClick={() => addTask()}>Add Task</button>
      </div>
      <div>
        {tasks.map((task, ind) => {
          return (
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  display: "flex",
                  width: "50%",
                  flexDirection: "row",
                  justifyContent: "space-evenly",
                  alignItems: "center",
                }}
              >
                <Checkbox
                  //   type="checkbox"
                  checked={task.taskCompleted}
                  onChange={() => toggleTaskCompleted(task.id)}
                />
                <p
                  style={{
                    textDecoration: task.taskCompleted ? "line-through" : "",
                  }}
                >
                  {task.task}
                </p>
                <button onClick={() => deleteTask(task.id)}>Delete</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
