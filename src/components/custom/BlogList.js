import React from "react";
import { Card, CardDescription, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function BlogList({ blogs, onEdit, onDelete }) {
  return (
    <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
      {blogs.map((blog) => (
        <Card key={blog.id} className="p-4">
          <CardHeader className="font-bold text-lg mb-2">{blog.title}</CardHeader>
          <CardDescription className="text-sm text-gray-600 mb-3">
            {blog.description.length > 100
              ? blog.description.slice(0, 100) + "..."
              : blog.description}
          </CardDescription>
          <CardFooter className="flex gap-2">
            <Button variant="secondary" onClick={() => onEdit(blog)}>
              Edit
            </Button>
            <Button
              variant="destructive"
              onClick={() => onDelete(blog.id)}
            >
              Delete
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
