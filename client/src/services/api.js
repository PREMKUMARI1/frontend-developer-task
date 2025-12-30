import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000", // update this if needed
});

export default API;
