import { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";

import { Form, FormGroup, Label, Input, Button } from "reactstrap";

import useBlogs from "../hooks/useBlogs";

function EditBlog() {
  const { id } = useParams();

  const navigate = useNavigate();

  const { blogs, updateBlog } = useBlogs();

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    author: "",
  });

  useEffect(() => {
    const blog = blogs.find((b) => b.id === Number(id));

    if (blog) {
      setFormData(blog);
    }
  }, [id, blogs]);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }, []);

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();

      updateBlog(Number(id), formData);

      navigate("/");
    },
    [id, formData, updateBlog, navigate],
  );

  return (
    <Form onSubmit={handleSubmit}>
      <FormGroup>
        <Label>Title</Label>

        <Input name="title" value={formData.title} onChange={handleChange} />
      </FormGroup>

      <FormGroup>
        <Label>Content</Label>

        <Input
          type="textarea"
          name="content"
          value={formData.content}
          onChange={handleChange}
        />
      </FormGroup>

      <FormGroup>
        <Label>Author</Label>

        <Input name="author" value={formData.author} onChange={handleChange} />
      </FormGroup>

      <Button color="primary">Update Blog</Button>
    </Form>
  );
}

export default EditBlog;
