import { useMemo } from "react";
import useBlogs from "../hooks/useBlogs";
import BlogCard from "../components/BlogCard";
import { Link } from "react-router-dom";
import { Button } from "reactstrap";

function Home() {
  const { blogs, deleteBlog } = useBlogs();

  const blogCount = useMemo(() => {
    console.log("Calculating blog count");

    return blogs.length;
  }, [blogs]);

  return (
    <div>
      <h3>Total Blogs: {blogCount}</h3>

      <Link to="/add">
        <Button color="success" className="mb-3">
          Add Blog
        </Button>
      </Link>

      {blogs.map((blog) => (
        <BlogCard key={blog.id} blog={blog} onDelete={deleteBlog} />
      ))}
    </div>
  );
}

export default Home;
