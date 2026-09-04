import api from "./api";

const getNotes = async () => {
    try {
        const response = await api.get("/notes");

        return { success: true, data: response.data.data };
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

const createNote = async (formData) => {
    try {
        const response = await api.post("/notes", formData);

        console.log(response.data);

        return {
            success: true,
            data: response.data.data,
            message: response.data.message,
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

async function getNoteById(id) {
    try {
        const response = await api.get(`/notes/${id}`);

        return { success: true, data: response.data.data };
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
}

async function EditNoteById(id, formData) {
    try {
        const response = await api.put(`/notes/${id}`, formData);

        return {
            success: true,
            data: response.data.data,
            message: response.data.message,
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
}

async function deleteNote(id) {
    try {
        const response = await api.delete(`/notes/${id}`);

        return {
            success: true,
            data: response.data.data,
            message: response.data.message,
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
}

const summarizeNote = async (id) => {
    try {
        const response = await api.post(`/notes/${id}/summarize`);

        return {
            success: true,
            data: response.data.data,
            message: response.data.message,
        };
    } catch (error) {
        const errorMessage =
            error.response?.data?.message ||
            error.message ||
            "Failed to generate AI summary";

        if (error.response) {
            console.log("Status Code: ", error.response.status);
            console.log("Server error response: ", error.response.data);
        }

        return { success: false, error: errorMessage };
    }
};

export {
    getNotes,
    createNote,
    getNoteById,
    EditNoteById,
    deleteNote,
    summarizeNote,
};
