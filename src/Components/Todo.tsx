import { useEffect, useState } from "react";
import "./Toggle.css";

type Task = {
  id: number;
  text: string;
  done: boolean;
  updatedAt: number;
};

function ToDo() {
  const [input, setInput] = useState<string>("");

  const [task, setTask] = useState<Task[]>(() => {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
      return JSON.parse(savedTasks) as Task[];
    }
    return [];
  });

  const sortedTasks = [...task].sort((a, b) => b.updatedAt - a.updatedAt);

  const [editIndex, setEditIndex] = useState(-1);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    setInput(event.target.value);
  }

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(task));
  }, [task]);

  function addTask() {
    if (input.trim() === "") return;

    if (editIndex !== -1) {
      const updatedTasks = task.map((t, i) => {
        if (i === editIndex) {
          return {
            id: Date.now(),
            text: input,
            done: t.done,
            updatedAt: Date.now(),
          };
        }
        return t;
        setInput("")
      });

      setTask(updatedTasks);
      setEditIndex(-1);
    } else {
      setTask([
        ...task,
        { id: Date.now(), text: input, done: false, updatedAt: Date.now() },
      ]);
    }

    setInput("");
  }

  function editTask(index: number) {
    setInput(task[index].text);
    setEditIndex(index);
  }

  function deleteTask(index: number) {
    const newTask: Task[] = [];
    for (let i = 0; i < task.length; i++) {
      if (i !== index) {
        newTask.push(task[i]);
      }
    }
    setTask(newTask);
    setEditIndex(-1)
    setInput("");
  }

  function toggleDone(index: number) {
    const newTask = task.map((t, i) => {
      if (i === index) {
        return { ...t, done: !t.done };
      }
      return t;
    });

    setTask(newTask);
  }

  return (
    <div className="body">
      <h2>To Do App</h2>

      <input
        className="input"
        type="text"
        value={input}
        onChange={handleChange}
        placeholder="Enter Task"
      />

      <button onClick={addTask} className="round">
        {editIndex === -1 ? "Add" : "Update"}
      </button>

      <ul>
  {sortedTasks.map((t) => {
    const originalIndex = task.findIndex(
      (item) => item.id === t.id
    );

    return (
      <li
        key={t.id}
        style={{ textDecoration: t.done ? "line-through" : "none" }}
        className="line"
      >
        <input
          type="checkbox"
          checked={t.done}
          onChange={() => toggleDone(originalIndex)}
        />

        {t.text}

        <button
          onClick={() => editTask(originalIndex)}
          className="round"
        >
          Edit
        </button>

        <button
          onClick={() => deleteTask(originalIndex)}
          className="round"
        >
          Delete
        </button>
      </li>
    );
  })}
</ul>
    </div>
  );
}