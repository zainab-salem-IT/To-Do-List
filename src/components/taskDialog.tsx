import type { Task, Category } from "@/types/type";
import { Dialog, DialogContent, DialogTitle } from "@radix-ui/react-dialog";
import { useState } from "react";
import { DialogFooter, DialogHeader, DialogTrigger } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";


export interface AddTaskDialogProps {
  onAdd: (task: Task) => void;
}

export default function AddTask({ onAdd }: AddTaskDialogProps) {
  const [title, setTitle] = useState("");
  const [description, setDesc] = useState("");
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState("");

  const handleAdd = () => {
    if (!title || !category) return;
    const newTask: Task = {
      id: Date.now(),
      title,
      description,
      category: category as Category,
      done: false,
    };
    setTitle("");
    setDesc("");
    setCategory("");
    setOpen(false);
    onAdd(newTask);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
  <DialogTrigger asChild>
    <Button variant="normal" className="text-center flex text-7xl absolute top-10 right-4">
      +
    </Button>
  </DialogTrigger>

  <DialogContent 
    className="max-w-lg w-full p-6 bg-red-50 border border-red-400 rounded-md shadow-lg"
  >
    <DialogHeader>
      <DialogTitle className="text-xl text-black font-medium mb-5 text-center">
        Add a New Task
      </DialogTitle>
    </DialogHeader>

    <div className="space-y-4">
      <Input
        className="border border-black focus-visible:border-2 focus-visible:border-red-400 focus-visible:ring-0"
        placeholder="Add Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <Textarea
        className="border border-black focus-visible:border-2 focus-visible:border-red-400 focus-visible:ring-0"
        placeholder="Description"
        value={description}
        onChange={(e) => setDesc(e.target.value)}
      />
      <div>
        <p className="font-medium mb-2">Select Category:</p>
        <div className="flex gap-2 flex-wrap">
          {["Work", "Study", "Family", "Intertainment"].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1 rounded-full border cursor-pointer ${
                category === cat
                  ? "bg-purple-400 text-white"
                  : "bg-purple-100 hover:bg-purple-200"
              }`} 
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </div>

    <DialogFooter className="mt-4 flex justify-end gap-2">
      <Button variant="secondary" onClick={() => setOpen(false)}>
        Cancel
      </Button>
      <Button onClick={handleAdd}>Add</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>

  );
}
