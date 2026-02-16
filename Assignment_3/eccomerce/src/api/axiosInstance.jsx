import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://fakestoreapi.com",
  timeout: 5000,
});

axiosInstance.interceptors.request.use(
  (config) => {
    console.log("Request sent:", config.url);

    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },

  (error) => {
    return Promise.reject(error);
  },
);

axiosInstance.interceptors.response.use(
  (response) => {
    console.log("responce received!");
    return response;
  },

  (error) => {
    console.log("Error : ", error.message);

    return Promise.reject(error);
  },
);

export default axiosInstance;
