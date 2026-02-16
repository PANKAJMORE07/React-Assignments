import { createContext, useState, useCallback } from "react";

export const BlogContext = createContext();

export const BlogProvider = ({ children }) => {
  const [blogs, setBlogs] = useState([
    {
      id: 1,
      title: "React Basics",
      content: "Introduction to React",
      author: "Pankaj",
    },
  ]);

  const addBlog = useCallback((blog) => {
    setBlogs((prev) => [...prev, { ...blog, id: Date.now() }]);
  }, []);

  const deleteBlog = useCallback((id) => {
    setBlogs((prev) => prev.filter((blog) => blog.id !== id));
  }, []);

  const updateBlog = useCallback((id, updatedBlog) => {
    setBlogs((prev) =>
      prev.map((blog) => (blog.id === id ? { ...blog, ...updatedBlog } : blog)),
    );
  }, []);

  return (
    <BlogContext.Provider
      value={{
        blogs,
        addBlog,
        deleteBlog,
        updateBlog,
      }}
    >
      {children}
    </BlogContext.Provider>
  );
};
