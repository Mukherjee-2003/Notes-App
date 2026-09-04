import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true,
});

const refreshApi = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true,
});

let refreshPromise = null;

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;
        if (error.response?.status === 401 && !originalRequest._retry) {
            console.log("Access Token Expired. Attempting refresh...");

            originalRequest._retry = true;

            try {
                if (refreshPromise) {
                    await refreshPromise;
                } else {
                    refreshPromise = refreshApi
                        .post("/auth/refresh")
                        .finally(() => (refreshPromise = null));

                    await refreshPromise;
                }

                console.log(
                    "Token refreshed successfully. Retrying request...",
                );

                return api(originalRequest);
            } catch (refreshError) {
                console.log(
                    "Refresh token expired or invalid. User must log in.",
                );


                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    },
);

export default api;
