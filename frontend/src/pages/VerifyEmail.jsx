import { useContext, useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import AuthContext from "../context/AuthContext";
import ErrorComponent from "../components/ErrorComponent";

const VerifyEmail = () => {
    const { verifyEmail } = useContext(AuthContext);
    const [searchParams] = useSearchParams();
    const token = searchParams.get("token");

    const [message, setMessage] = useState("123");
    const [status, setStatus] = useState("loading");

    useEffect(() => {
        async function verifyUserEmail() {
            try {
                if (!token) {
                    setMessage("Token not found, verification failed");
                    setStatus("error");
                    return;
                }
                const result = await verifyEmail(token);

                if (result.success) {
                    setMessage(null);
                    setStatus("success");
                    return;
                }
                setMessage(result.error);
                setStatus("error");
            } catch (error) {
                console.error(error);
                setMessage("Something went wrong. Please try again.");
                setStatus("error");
            }
        }

        verifyUserEmail();
    }, [verifyEmail, token]);

    return (
        <div className="w-full min-h-screen bg-slate-50 flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-100 p-8 text-center animate-fade-in">
                {/* LOADING STATE */}
                {status === "loading" && (
                    <div className="space-y-6 py-4">
                        <div className="flex justify-center">
                            <div className="w-12 h-12 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
                        </div>
                        <div className="space-y-2">
                            <h2 className="text-xl font-semibold text-slate-800">
                                Verifying your email
                            </h2>
                            <p className="text-sm text-slate-500">
                                Please wait while we validate your secure
                                token...
                            </p>
                        </div>
                    </div>
                )}

                {/* ERROR STATE */}
                {status === "error" && (
                    <div className="space-y-6">
                        <div className="mx-auto flex items-center justify-center h-14 w-14 rounded-full bg-red-50 border border-red-100">
                            <span className="text-2xl">⚠️</span>
                        </div>
                        <div className="space-y-2">
                            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                                Verification Failed
                            </h2>
                            <p className="text-sm text-slate-500">
                                We could not verify your email address.
                            </p>
                        </div>
                        <div className="text-left">
                            <ErrorComponent message={message} />
                        </div>
                        <div className="pt-2">
                            <Link
                                to="/register"
                                className="inline-block w-full text-center bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium py-2.5 px-4 rounded-lg transition-colors text-sm"
                            >
                                Back to Registration
                            </Link>
                        </div>
                    </div>
                )}

                {/* SUCCESS STATE */}
                {status === "success" && (
                    <div className="space-y-6">
                        <div className="mx-auto flex items-center justify-center h-14 w-14 rounded-full bg-green-50 border border-green-100">
                            <span className="text-2xl">✅</span>
                        </div>
                        <div className="space-y-2">
                            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                                Email Verified!
                            </h2>
                            <p className="text-sm text-slate-500">
                                Your account is active and ready to use.
                            </p>
                        </div>
                        <div className="pt-2">
                            <Link
                                to="/login"
                                className="inline-block w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg shadow-sm shadow-blue-100 transition-colors text-sm"
                            >
                                Go to Login
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default VerifyEmail;
