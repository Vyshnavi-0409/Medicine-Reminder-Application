import axios from "axios";

const API = axios.create({
  baseURL: "https://medicine-reminder-application-ayw6.onrender.com/api"
});

export default API;