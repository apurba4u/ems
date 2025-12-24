import { useContext, useState } from "react";
import NewTask from "../TaskList/NewTask";
import React from "react";
import { AuthContext } from "../../context/AuthProvider";

const CreateTask = () => {
  const [userData, setUserData] = useContext(AuthContext);

  const [newTask, setNewTask] = useState([]);
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [asignTo, setAsignTo] = useState("");
  const [category, setCategory] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    setNewTask({
      taskTitle,
      taskDescription,
      taskDate,
      category,
      active: false,
      newTask: true,
      failed: false,
      completed: false,
    });

    const data = userData;
    console.log(data);
    data.forEach(function (elem) {
      if (asignTo == elem.firstName) {
        elem.tasks.push(newTask);
        elem.taskCounts.newTask = elem.taskCounts.newTask + 1;
      }
    });
    setUserData(data);
    console.log(data);

    setTaskTitle("");
    setTaskDate("");
    setTaskDescription("");
    setAsignTo("");
    setCategory("");
  };

  return (
    <div className="p-5 bg-[#1C1C1C] mt-7 rounded">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex flex-wrap w-full items-start justify-between"
      >
        <div className="w-1/2">
          <div>
            <h3 className="text-sm text-gray-300 mb-0.5">Task Title</h3>
            <input
              type="text"
              value={taskTitle}
              onChange={(e) => {
                setTaskTitle(e.target.value);
              }}
              className="outline-none bg-transparent border-emerald-500 font-medium text-sm py-1 px-2 rounded w-4/5 border-2 placeholder:text-gray-400 mb-4"
              placeholder="Make a UI design"
            />
          </div>
          <div>
            <h3 className="text-sm text-gray-300 mb-0.5">Date</h3>
            <input
              type="date"
              value={taskDate}
              onChange={(e) => {
                setTaskDate(e.target.value);
              }}
              className="outline-none bg-transparent border-emerald-500 font-medium text-sm py-1 px-2 rounded w-4/5 border-2 placeholder:text-gray-400 mb-4"
            />
          </div>
          <div>
            <h3 className="text-sm text-gray-300 mb-0.5">Assign to</h3>
            <input
              type="text"
              value={asignTo}
              onChange={(e) => {
                setAsignTo(e.target.value);
              }}
              className="outline-none bg-transparent border-emerald-500 font-medium text-sm py-1 px-2 rounded w-4/5 border-2 placeholder:text-gray-400 mb-4"
              placeholder="employee name"
            />
          </div>
          <div>
            <h3 className="text-sm text-gray-300 mb-0.5">Category</h3>
            <input
              type="text"
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
              }}
              className="outline-none bg-transparent border-emerald-500 font-medium text-sm py-1 px-2 rounded w-4/5 border-2 placeholder:text-gray-400 mb-4"
              placeholder="Category"
            />
          </div>
        </div>

        <div className="w-1/2">
          <h3 className="w-2/5 flex flex-col items-start">Description</h3>
          <textarea
            value={taskDescription}
            onChange={(e) => {
              setTaskDescription(e.target.value);
            }}
            className="outline-none bg-transparent border-emerald-500 font-medium text-sm py-2 px-4 rounded w-full h-44  border-2 placeholder:text-gray-400 mb-4"
          ></textarea>
          <button className="border-none outline-none hover:bg-emerald-600 text-white mt-7 font-semibold rounded-lg bg-emerald-500 text-lg py-2 px-8">
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;
