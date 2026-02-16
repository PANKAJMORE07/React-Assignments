import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";

import { Form, FormGroup, Label, Input, Button } from "reactstrap";

import useBlogs from "../hooks/useBlogs";

function AddBlog() {
  const navigate = useNavigate();

  const { addBlog } = useBlogs();

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    author: "",
  });

  // useCallback optimization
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

      addBlog(formData);

      navigate("/");
    },
    [formData, addBlog, navigate],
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

      <Button color="success">Add Blog</Button>
    </Form>
  );
}

export default AddBlog;
