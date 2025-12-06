import axios from "axios";

export function getAccessToken() {
    const token = localStorage.getItem("PFTAccessToken");
    if (!token) {
        return "";
    }
    return `Bearer ${token}`;
}

const apiURL = import.meta.env.VITE_API_URL;

const instance = axios.create({
    baseURL: apiURL,
    headers: {
        Authorization: getAccessToken(),
    },
});

instance.interceptors.request.use(
    (config) => {
        const token = getAccessToken();
        if (token) {
            config.headers.Authorization = token;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

instance.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            if (window.location.pathname !== "/auth/login") {
                localStorage.removeItem("PFTAccessToken");
                window.location.href = "/auth/login";
            }
        }
        return Promise.reject(error);
    }
);

export default instance;
