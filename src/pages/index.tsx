import React, { useEffect, useState } from "react";
import Navbar from "@/components/ui/navBar";
import AddTaskDialog from "@/components/taskDialog";
import type { Task, Category } from "@/types/type";
import { Checkbox } from "@/components/ui/checkbox";

export default function Home() {
  const [hideTask, setHideTask] = useState(false);
  const [tasks, setTasks] = useState<Task[]>(() => {
    const stored = localStorage.getItem("tasks");
    return stored ? JSON.parse(stored) : [];
  });
  ///////////////////////////////////////////////////


  ///////////////////////////////////////////////////////
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editData, setEditData] = useState({
    title: "",
    description: "",
    category: "",
  });

  // Save tasks to localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add new task
  const handleAddTask = (newTask: Task) => {
    setTasks((prev) => [...prev, newTask]);
  };

  // Delete task
  const handleDelete = (id: number) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  // Toggle done state
  const handleDone = (id: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  // Start editing
  const handleEditClick = (task: Task) => {
    setEditingId(task.id);
    setEditData({
      title: task.title,
      description: task.description,
      category: task.category,
    });
  };

  // Save edited task
  const handleSave = (id: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              title: editData.title,
              description: editData.description,
              category: editData.category as Category,
            }
          : task
      )
    );
    setEditingId(null);
  };

  // ✅ Filter tasks:
  let visibleTasks = tasks;
  if (hideTask) visibleTasks = visibleTasks.filter((t) => !t.done);
  if (selectedCategory)
    visibleTasks = visibleTasks.filter((t) => t.category === selectedCategory);

  return (
    <div className="flex">
      <Navbar
        selectedCategory={selectedCategory}
        onSelectCategory={(cat) => setSelectedCategory(cat)} 
        hideDone={hideTask}
        onToggleHideDone={() => setHideTask(!hideTask)}
      />

      <main className="flex-1 p-6">
        <AddTaskDialog onAdd={handleAddTask} />

        <div className="mt-20 space-y-4">
          {visibleTasks.map((task) => (
            <div
              key={task.id}
              className={`border p-4 rounded-md shadow-sm bg-white ${
                task.done ? "opacity-60" : ""
              }`}
            >
              {editingId === task.id ? (
                // ✏️ Edit Mode
                <div className="space-y-2">
                  <input
                    type="text"
                    className="border rounded p-1 w-full"
                    value={editData.title}
                    onChange={(e) =>
                      setEditData({ ...editData, title: e.target.value })
                    }
                  />
                  <textarea
                    className="border rounded p-1 w-full"
                    value={editData.description}
                    onChange={(e) =>
                      setEditData({ ...editData, description: e.target.value })
                    }
                  />
                  <select
                    className="border rounded p-1 w-full"
                    value={editData.category}
                    onChange={(e) =>
                      setEditData({ ...editData, category: e.target.value })
                    }
                  >
                    <option value="">Select Category</option>
                    <option value="Work">Work</option>
                    <option value="Study">Study</option>
                    <option value="Family">Family</option>
                    <option value="Intertainment">Intertainment</option>
                  </select>

                  <div className="flex gap-2 mt-2">
                    <button
                      onClick={() => handleSave(task.id)}
                      className="px-3 py-1 bg-green-500 text-white rounded"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="px-3 py-1 bg-gray-400 text-white rounded"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                // 👀 View Mode
                <>
                  <h2
                    className={`font-semibold text-lg ${
                      task.done ? "line-through text-gray-500" : ""
                    }`}
                  >
                    {task.title}
                  </h2>
                  <p
                    className={`text-sm ${
                      task.done ? "line-through text-gray-400" : "text-gray-600"
                    }`}
                  >
                    {task.description}
                  </p>
                  <p
                    className={`text-sm mt-1 ${
                      task.done ? "line-through text-gray-400" : "text-blue-600"
                    }`}
                  >
                    Category: {task.category}
                  </p>

                  <div className="flex gap-3 mt-3">
                    <button
                      onClick={() => handleEditClick(task)}
                      className="text-blue-500 hover:underline"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(task.id)}
                      className="text-red-500 hover:underline"
                    >
                      Delete
                    </button>
                    <label className="flex items-center gap-1 cursor-pointer">
                      <Checkbox
                        checked={task.done}
                        onCheckedChange={() => handleDone(task.id)}
                      />
                      <span>{task.done ? "Undo" : "Done"}</span>
                    </label>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
