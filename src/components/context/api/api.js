import axios from 'axios'


const api = axios.create ({
    baseURL:"https://virginiabakery.alwaysdata.net/api/",
    // baseURL:"http://127.0.0.1:8000/api/",
    headers :{
        //tells Json we are using json data type
        "Content-type":"application/json"
    }
 })

 //interceptor run before every request
 //automatically attach the JWT token so protected end points can identify logged in user

 api.interceptors.request.use(
  (config) => {
    const access_token = localStorage.getItem("access_token");

    if (
      access_token &&
      !config.url?.includes("center/auth/login")
    ) {
      config.headers.Authorization = `Bearer ${access_token}`;
    }

    // Only set JSON content type for normal JavaScript objects.
    // FormData must be allowed to become multipart/form-data.
    if (config.data instanceof FormData) {
      delete config.headers["Content-Type"];
      delete config.headers["content-type"];
    } else {
      config.headers["Content-Type"] = "application/json";
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
})

export default api