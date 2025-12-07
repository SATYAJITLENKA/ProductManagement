import axios from 'axios';

const API_BASE_URL = 'https://fakestoreapi.com';

export const productsApi = axios.create({
  baseURL: API_BASE_URL,
});

export const fetchProducts = async () => {
  try {
    const response = await productsApi.get('/products');
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
};

export const fetchCategories = async () => {
  try {
    const response = await productsApi.get('/products/categories');
    return response.data;
  } catch (error) {
    console.error("Error fetching categories:", error);
    throw error;
  }
};

export const addProduct = async (productData) => {
  try {
    const response = await productsApi.post('/products', productData);
    return response.data;
  } catch (error) {
    console.error("Error adding product:", error);
    throw error;
  }
};

export const editProduct = async (id, productData) => {
  try {
    const response = await productsApi.put(`/products/${id}`, productData);
    return response.data;
  } catch (error) {
    console.error("Error editing product:", error);
    throw error;
  }
};

export const deleteProduct = async (id) => {
  try {
    const response = await productsApi.delete(`/products/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error deleting product:", error);
    throw error;
  }
};
