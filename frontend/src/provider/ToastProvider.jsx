import { useState } from "react";
import ToastContext from "../context/ToastContext";

const ToastProvider = ({ children }) => {
    const [toast, setToast] = useState(null);

    function showToast(message, type = "success") {
        setToast({
            message,
            type,
        });

        setTimeout(() => {
            setToast(null);
        }, 3000);
    }
    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}
            {toast && (
                <div
                    className={`fixed top-5 right-5 z-50 rounded-md px-4 py-3 text-white shadow-lg ${
                        toast.type === "success" ? "bg-green-600" : "bg-red-600"
                    }`}
                >
                    {toast.message}
                </div>
            )}
        </ToastContext.Provider>
    );
};

export default ToastProvider;
