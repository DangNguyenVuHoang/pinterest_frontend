import axios from "./axios";

export const getImages = () => axios.get("/images");
export const searchImages = (keyword) =>
  axios.get(`/images/search?keyword=${keyword}`);


export const getImageDetail = (id) => axios.get(`/images/${id}`);
export const getComments = (id) => axios.get(`/images/${id}/comments`);
export const postComment = (id, data) =>
  axios.post(`/images/${id}/comments`, data);

export const checkSaved = (id) => axios.get(`/images/${id}/saved`);
export const toggleSave = (id) => axios.post(`/images/${id}/save`);

export const createImage = (data) => axios.post("/images", data);
export const deleteImage = (id) => axios.delete(`/images/${id}`);

