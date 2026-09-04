import { useContext, useState } from "react";
import AuthContext from "../context/AuthContext";
import ErrorComponent from "../components/ErrorComponent";

const ForgotPassword = () => {
    const { forgotPassword } = useContext(AuthContext);
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState(null);
    const [isSuccess, setIsSuccess] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            const result = await forgotPassword(email);

            console.log(result);

            if (result.success) {
                setMessage(null);

                setIsSuccess(true);

                return;
            }
            setMessage(result.error);
        } catch (error) {
            console.error(error);
        }
    }

    if (isSuccess && email) {
        return (
            <div className="w-1/3 text-lg border text-center text-black bg-yellow-300 shadow-sm border-yellow-400 rounded-md mx-auto p-7 mt-10">
                <p>Password reset mail has been successfully sent to {email}</p>
            </div>
        );
    }

    return (
        <div className="w-1/3 bg-white border border-slate-400 rounded-md mx-auto p-5 mt-10">
            <h2 className="text-2xl font-bold text-center">
                Request Password Reset Link
            </h2>
            <form className="mt-10 mb-5" onSubmit={handleSubmit}>
                <label htmlFor="email">
                    Email:{" "}
                    <input
                        type="email"
                        name="email"
                        id="email"
                        onChange={(e) => setEmail(e.target.value)}
                        value={email}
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

export default ForgotPassword;
