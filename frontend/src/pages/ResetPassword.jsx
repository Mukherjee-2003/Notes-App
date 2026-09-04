import { useNavigate, useSearchParams } from "react-router-dom";
import ErrorComponent from "../components/ErrorComponent";
import { useContext, useState } from "react";
import AuthContext from "../context/AuthContext";
import ToastContext from "../context/ToastContext";

const ResetPassword = () => {
    const { resetPassword } = useContext(AuthContext);
    const { showToast } = useContext(ToastContext);
    const [searchParams] = useSearchParams();
    const token = searchParams.get("token");
    const [message, setMessage] = useState(null);
    const [newPassword, setNewPassword] = useState("");
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        try {
            const result = await resetPassword(token, newPassword);

            if (result.success) {
                setMessage(null);

                showToast(result.message);

                navigate("/login");

                return;
            }
            setMessage(result.error);
        } catch (error) {
            console.error(error);
        }
    }
    return (
        <div className="w-1/3 bg-white border border-slate-400 rounded-md mx-auto p-5 mt-10">
            <h2 className="text-2xl font-bold text-center">Update Password</h2>
            <form className="mt-10 mb-5" onSubmit={handleSubmit}>
                <label htmlFor="newPassword">
                    New Password:{" "}
                    <input
                        type="password"
                        name="newPassword"
                        id="newPassword"
                        onChange={(e) => setNewPassword(e.target.value)}
                        value={newPassword}
                        className="block border border-slate-400 rounded-md w-full mt-3 p-2"
                    />
                </label>
                <button
                    type="submit"
                    className="bg-blue-500 text-white cursor-pointer rounded-md p-2 block w-1/2 mx-auto mt-3 text-sm"
                >
                    Submit
                </button>
            </form>
            {message && <ErrorComponent message={message} />}
        </div>
    );
};

export default ResetPassword;
