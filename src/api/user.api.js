import axios from "./axios";

export const getMe = () => axios.get("/users/me");
export const updateMe = (data) => axios.put("/users/me", data);

export const getMyCreatedImages = () => axios.get("/users/me/created-images");
export const getMySavedImages = () => axios.get("/users/me/saved-images");
