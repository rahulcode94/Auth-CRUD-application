import axios from 'axios'

export const crudBaseUrl = axios.create({
  baseURL: `${import.meta.env.VITE_BACKEND_BASE_URL}/crud`, 
  headers: {
    'Content-Type': 'application/json',
  },
});

export const userBaseUrl = axios.create({
  baseURL: `${import.meta.env.VITE_BACKEND_BASE_URL}/user`, 
  
});


crudBaseUrl.interceptors.request.use(
  (config) => {
    const authToken = localStorage.getItem("userAuth");
    const token = authToken ? JSON.parse(authToken)?.token : null;

    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    console.log("auth-req-err", error);
    return Promise.reject(error);
  }
);

crudBaseUrl.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem("userAuth");
      window.location.href = "/login";
    }
    return Promise.reject(error); 
  }
);

