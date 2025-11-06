"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import BlogDialog from "@/components/custom/BlogDialog";
import BlogList from "@/components/custom/BlogList";
export default function BlogsPage() {
  const [blogs, setBlogs] = useState([
    { id: 1, title: "Blog 1", description: "Lorem Ipsum is simply dummy text..." },
    { id: 2, title: "Blog 2", description: "Lorem Ipsum is simply dummy text..." },
    { id: 3, title: "Blog 3", description: "Lorem Ipsum is simply dummy text..." },
    { id: 4, title: "Blog 4", description: "Lorem Ipsum is simply dummy text..." },
    { id: 5, title: "Blog 5", description: "Lorem Ipsum is simply dummy text..." },
  ]);
  const [openDialog, setOpenDialog] = useState(false);
  const [editBlog, setEditBlog] = useState(null);
  const handleAdd = (blog) => {
    if (editBlog) {
      setBlogs((prev) =>
        prev.map((b) => (b.id === editBlog.id ? { ...b, ...blog } : b))
      );
    } else {
      setBlogs([...blogs, { id: Date.now(), ...blog }]);
    }
    setEditBlog(null);
    setOpenDialog(false);
  };
  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this blog?")) {
      setBlogs(blogs.filter((b) => b.id !== id));
    }
  };
  return (
    <div className="min-h-screen bg-linear-to-r from-yellow-200 to-orange-300 p-8">
      <Button className="mb-6" onClick={() => setOpenDialog(true)}>
        Add Blog
      </Button>
      <BlogList
        blogs={blogs}
        onEdit={(b) => {
          setEditBlog(b);
          setOpenDialog(true);
        }}
        onDelete={handleDelete}
      />
      <BlogDialog
        open={openDialog}
        setOpen={setOpenDialog}
        onSave={handleAdd}
        editBlog={editBlog}
      />
    </div>
  );
}
