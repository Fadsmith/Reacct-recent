import React, { useState } from 'react';
import { FaPen, FaTrash, FaCheck, FaTimes } from 'react-icons/fa';

const Todo = () => {
  const [tasks, setTasks] = useState([
    'i want to eat',
    'i want to run',
    'i want to sleep',
    'i want to cook',
  ]);
  const [task, setTask] = useState('');
  const [editIndex, setEditIndex] = useState(null);
  const [editText, setEditText] = useState('');

  const handleAddTask = () => {
    if (!task.trim()) return;
    setTasks([...tasks, task.trim()]);
    setTask('');
  };

  const handleDeleteTask = (indexToDelete) => {
    const questionDelete = window.confirm('You are about to delete an item');
    if (questionDelete) {
      const updatedTasks = tasks.filter((_, idx) => idx !== indexToDelete);
      setTasks(updatedTasks);

      if (editIndex === indexToDelete) {
        setEditIndex(null);
        setEditText('');
      }
    }
  };

  // Start inline editing when FaPen is clicked
  const handleStartEdit = (indexToEdit) => {
    setEditIndex(indexToEdit);
    setEditText(tasks[indexToEdit]);
  };

  // Save the edited inline input
  const handleSaveEdit = (indexToSave) => {
    if (!editText.trim()) return;
    const updatedTasks = tasks.map((item, idx) =>
      idx === indexToSave ? editText.trim() : item
    );
    setTasks(updatedTasks);
    setEditIndex(null);
    setEditText('');
  };

  // Cancel inline editing without saving
  const handleCancelEdit = () => {
    setEditIndex(null);
    setEditText('');
  };

  return (
    <div className="w-1/2 m-auto mt-10">
      <h1 className="text-center text-4xl font-bold mb-4">
        Write your task below
      </h1>

      <div className="flex justify-between">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAddTask()}
          placeholder="Enter a new task..."
          className="w-full box-border bg-green-200 p-2 outline-none"
        />
        <button
          type="button"
          onClick={handleAddTask}
          className="bg-orange-600 text-white border-gray-700 px-4 py-2 shrink-0 cursor-pointer"
        >
          Add task
        </button>
      </div>

      <div className="bg-gray-500 mt-4">
        {tasks.length < 1 ? (
          <h1 className="h-32 text-center text-white flex justify-center items-center">
            Oops, there are no tasks
          </h1>
        ) : (
          <div>
            {tasks.map((eachTask, uni) => (
              <div
                key={uni}
                className="flex justify-between gap-2 items-center py-2 px-4 bg-pink-600 text-white border"
              >
                {editIndex === uni ? (
                  <div className="flex items-center gap-2 w-full">
                    <span className="font-bold">{uni + 1}:</span>
                    <input
                      type="text"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleSaveEdit(uni);
                        if (e.key === 'Escape') handleCancelEdit();
                      }}
                      autoFocus
                      className="flex-1 bg-white text-black px-2 py-1 rounded outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => handleSaveEdit(uni)}
                      title="Save"
                      className="cursor-pointer hover:text-green-300"
                    >
                      <FaCheck />
                    </button>
                    <button
                      type="button"
                      onClick={handleCancelEdit}
                      title="Cancel"
                      className="cursor-pointer hover:text-red-300"
                    >
                      <FaTimes />
                    </button>
                  </div>
                ) : (
                  <>
                    <p>
                      <span className="font-bold mr-2">{uni + 1}:</span>
                      {eachTask}
                    </p>
                    <div className="flex gap-3">
                      <FaPen
                        onClick={() => handleStartEdit(uni)}
                        className="cursor-pointer hover:text-yellow-300"
                      />
                      <FaTrash
                        onClick={() => handleDeleteTask(uni)}
                        className="cursor-pointer hover:text-black"
                      />
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Todo;