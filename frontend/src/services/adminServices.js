import api from "./api";

const getAdminStats = async () => {
    try {
        const response = await api.get("/admin/stats");

        return {
            success: true,
            data: response.data?.data,
            message: response.data?.message,
        };
    } catch (error) {
        const errorMessage =
            error.response?.data?.message ||
            error.message ||
            "An invalid error ocuured";

        if (error.response) {
            console.log("Status Code: ", error.response.status);
            console.log("Server error response: ", error.response.data);
        }

        return { success: false, error: errorMessage };
    }
};

const getAdminUsers = async (page = 1, limit = 5) => {
    try {
        const response = await api.get("/admin/users", {
            params: {
                page,
                limit,
            },
        });


        return {
            success: true,
            data: response.data?.data,
            message: response.data?.message,
        };
    } catch (error) {
        const errorMessage =
            error.response?.data?.message ||
            error.message ||
            "An invalid error ocuured";

        if (error.response) {
            console.log("Status Code: ", error.response.status);
            console.log("Server error response: ", error.response.data);
        }

        return { success: false, error: errorMessage };
    }
};

export { getAdminStats, getAdminUsers };
