import axios from "axios";

const api = axios.create({ baseURL: "/api" });

export const getFeeds = () => api.get("/feed").then((res) => res.data.data);
export const createFeed = (data) => api.post("/feed", data).then((res) => res.data.data);
