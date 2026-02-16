import { useParams } from "react-router-dom";
import useBlogs from "../hooks/useBlogs";

import { Card, CardBody, CardTitle, CardText } from "reactstrap";

function BlogDetails() {
  const { id } = useParams();

  const { blogs } = useBlogs();

  const blog = blogs.find((b) => b.id === Number(id));

  if (!blog) {
    return <h3>Blog not found</h3>;
  }

  return (
    <Card>
      <CardBody>
        <CardTitle tag="h3">{blog.title}</CardTitle>

        <CardText>
          <strong>Author:</strong> {blog.author}
        </CardText>

        <CardText>{blog.content}</CardText>
      </CardBody>
    </Card>
  );
}

export default BlogDetails;
