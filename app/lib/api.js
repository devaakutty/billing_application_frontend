import axios from "axios";

const API = axios.create({
    // baseURL : process.env.NEXT_PUBLIC_API,
    // withCredentials : true 
     baseURL: "http://localhost:8000/api",
});
export default API;

// http://localhost:8000/api