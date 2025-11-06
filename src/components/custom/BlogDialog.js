"use client";
import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
export default function BlogDialog({ open, setOpen, onSave, editBlog }) {
  // Initialize state based on editBlog or empty
  const [title, setTitle] = useState(editBlog?.title || "");
  const [description, setDescription] = useState(editBlog?.description || "");
  // Update state only when dialog opens
  React.useEffect(() => {
    if (open) {
      setTitle(editBlog?.title || "");
      setDescription(editBlog?.description || "");
    }
  }, [open, editBlog]);

  const handleSubmit = () => {
    onSave({ title, description });
    setOpen(false); // close dialog after saving
  };
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{editBlog ? "Edit Blog" : "Add Blog"}</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-2 mt-4">
          <label className="font-medium">Title</label>
          <input
            className="border p-2 rounded"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter Title"
          />
          <label className="font-medium">Description</label>
          <textarea
            className="border p-2 rounded"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter Description"
          />
        </div>
        <DialogFooter className="mt-4">
          <Button onClick={handleSubmit}>
            {editBlog ? "Update" : "Add"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
