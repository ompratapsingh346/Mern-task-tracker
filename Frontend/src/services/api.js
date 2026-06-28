import axios from "axios";

const API = axios.create({
  baseURL: "https://mern-task-tracker-whjw.onrender.com/api",
});

export default API;