import { useContext } from "react";
import { BlogContext } from "../context/BlogContext";

function useBlogs() {
  return useContext(BlogContext);
}

export default useBlogs;
