import axios from "axios";

const API = axios.create({
  
  baseURL: "https://crudbackendjdbc-production.up.railway.app/"   // your backend
});

export const getUsers = () => API.get("/getAll");
export const addUser = (data) => API.post("/save", data);
export const deleteUser = (id) => API.delete(`/delete/${id}`);
export const updateUser = (id, data) => API.put(`/update/${id}`, data);
