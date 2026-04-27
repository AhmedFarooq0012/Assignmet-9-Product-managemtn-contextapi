import axios  from "axios";
const API = axios.create({baseURL: 'https://dummyjson.com'})
export const getProducts = () => API.get('/');
export const getProductById = (id) => API.get(`/${id}`);
export const addProductApi = (data) => API.post('/add', data);
export const updateProductApi = (id, data) => API.put(`/${id}`, data);
export const deleteProductApi = (id) => API.delete(`/${id}`);
