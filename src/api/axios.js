import axios from "axios";

const API = axios.create({
  baseURL: "https://6a152dd391ff9a63de0796dc.mockapi.io/api/v1"
});

export default API;