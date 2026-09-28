import { useEffect, useState } from "react";
import AuthContext from "../context/AuthContext";
import api from "../services/api";

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        const getAuth = async () => {
            try {
                const response = await api.get("/auth/me");

                setUser(response.data?.data);
            } catch (error) {
                if (error.response) {
                    console.error("Status Code: ", error.response.status);
                    console.error("Server Error Data: ", error.response.data);
                } else {
                    console.error(error.message);
                }
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        getAuth();
    }, []);

    async function register(formData) {
        try {
            const response = await api.post("/auth/register", formData);

            console.log("Register success response: ", response.data);

            return { success: true, message: response.data.message };
        } catch (error) {
            const errorMessage =
                error.response?.data?.message ||
                error.message ||
                "An unknown error occured";

            if (error.response) {
                console.log("Status code: ", error.response.status);
                console.log("Server Error Data: ", error.response.data);
            }

            return { success: false, error: errorMessage };
        }
    }

    async function login({ email, password }) {
        try {
            const response = await api.post("/auth/login", { email, password });

            setUser(response.data.data);

            console.log("Login Success Response: ", response.data);

            return { success: true, message: response.data.message };
        } catch (error) {
            const errorMessage =
                error.response?.data?.message ||
                error.message ||
                "An unknown error occured";

            if (error.response) {
                console.error("Status Code: ", error.response.status);
                console.error("Server Error Data: ", error.response.data);
            }
            return { success: false, error: errorMessage };
        }
    }

    async function logout() {
        try {
            const response = await api.post("/auth/logout");

            setUser(null);

            console.log("Logout success response: ", response.data);

            return { success: true, message: response.data.message };
        } catch (error) {
            const errorMessage =
                error.response?.data?.message ||
                error.message ||
                "An unknown error occured";

            if (error.response) {
                console.error("Status Code: ", error.response.status);
                console.error("Server Error Data: ", error.response.data);
            }
            return { success: false, error: errorMessage };
        }
    }

    async function verifyEmail(token) {
        try {
            const response = await api.post("/auth/verify-email", { token });

            return {
                success: true,
                message: response.data.message,
            };
        } catch (error) {
            const errorMessage =
                error.response?.data?.message ||
                error.message ||
                "An unknown error occured";

            if (error.response) {
                console.error("Status Code: ", error.response.status);
                console.error("Server Error Data: ", error.response.data);
            }
            return { success: false, error: errorMessage };
        }
    }

    async function forgotPassword(email) {
        try {
            const response = await api.post("/auth/forgot-password", { email });

            return { success: true, message: response.data.message };
        } catch (error) {
            const errorMessage =
                error.response?.data?.message ||
                error.message ||
                "An unknown error occured";

            if (error.response) {
                console.error("Status Code: ", error.response.status);
                console.error("Server Error Data: ", error.response.data);
            }
            return { success: false, error: errorMessage };
        }
    }
    async function resetPassword(token, password) {
        try {
            const response = await api.post("/auth/reset-password", {
                token,
                password,
            });

            return { success: true, message: response.data.message };
        } catch (error) {
            const errorMessage =
                error.response?.data?.message ||
                error.message ||
                "An unknown error occured";

            if (error.response) {
                console.error("Status Code: ", error.response.status);
                console.error("Server Error Data: ", error.response.data);
            }
            return { success: false, error: errorMessage };
        }
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                logout,
                register,
                verifyEmail,
                forgotPassword,
                resetPassword,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};
export default AuthProvider;
