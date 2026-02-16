import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import Layout from "./components/Layout"; 

const Home = lazy(() => import("./pages/Home"));
const BlogDetails = lazy(() => import("./pages/BlogDetails"));

const AddBlog = lazy(() => import("./pages/AddBlog"));
const EditBlog = lazy(() => import("./pages/EditBlog"));


function App() {
  return (
    <Suspense fallback={<h3>Loading...</h3>}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="add" element={<AddBlog />} />
          <Route path="edit/:id" element={<EditBlog />} />
          <Route path="blog/:id" element={<BlogDetails />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;
