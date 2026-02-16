import { Card, CardBody, CardTitle, Button } from "reactstrap";

import { Link } from "react-router-dom";

function BlogCard({ blog, onDelete }) {
  return (
    <Card className="mb-3">
      <CardBody>
        <CardTitle tag="h5">{blog.title}</CardTitle>

        <p>{blog.author}</p>

        <Link to={`/blog/${blog.id}`}>
          <Button color="primary" className="me-2">
            View
          </Button>
        </Link>

        <Link to={`/edit/${blog.id}`}>
          <Button color="warning" className="me-2">
            Edit
          </Button>
        </Link>

        <Button color="danger" onClick={() => onDelete(blog.id)}>
          Delete
        </Button>
      </CardBody>
    </Card>
  );
}

export default BlogCard;
