import { createContext, useState, useEffect } from "react";
import axiosInstance from "../api/axiosInstance";

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);

  const fetchProducts = async () => {
    try {
      const response = await axiosInstance.get("/products");

      setProducts(response.data);
    } catch (err) {
      setError("Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const addProduct = async (newProduct) => {
    try {
      const response = await axiosInstance.post("/products", newProduct);

      setProducts([...products, response.data]);
      console.log("added product", response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteProduct = async (id) => {
    try {
      await axiosInstance.delete(`/products/${id}`);

      setProducts(products.filter((product) => product.id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  const updateProduct = async (id, updatedProduct) => {
    try {
      const response = await axiosInstance.put(
        `/products/${id}`,
        updatedProduct,
      );

      const intID = Number(id);
      setProducts(
        products.map((product) =>
          product.id === intID ? response.data : product,
        ),
      );

      console.log("updated data: ", response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        loading,
        error,
        addProduct,
        deleteProduct,
        updateProduct,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};
