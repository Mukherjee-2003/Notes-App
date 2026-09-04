import { useContext, useState } from "react";
import AuthContext from "../context/AuthContext";

import { Link } from "react-router-dom";
import ToastContext from "../context/ToastContext";

const LoginForm = () => {
    const { showToast } = useContext(ToastContext);
    const { login } = useContext(AuthContext);
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });
    const [message, setMessage] = useState(null);

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData({ ...formData, [name]: value });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        const result = await login(formData);

        if (result.success) {
            setFormData({
                email: "",
                password: "",
            });

            setMessage(null);

            showToast(result.message);

            return;
        }

        setMessage(result.error);
    }
    return (
        <div className="w-full min-h-screen bg-slate-50 flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-100 p-8 space-y-6">
                {/* Header section */}
                <div className="text-center space-y-2">
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                        Welcome back
                    </h2>
                    <p className="text-sm text-slate-500">
                        Log in to access your personal notes
                    </p>
                </div>

                {/* Form section */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label
                            htmlFor="email"
                            className="block text-sm font-medium text-slate-700 mb-1"
                        >
                            Email Address
                        </label>
                        <input
                            type="email"
                            name="email"
                            id="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="name@example.com"
                            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
                        />
                    </div>

                    <div>
                        <div className="flex items-center justify-between mb-1">
                            <label
                                htmlFor="password"
                                className="block text-sm font-medium text-slate-700"
                            >
                                Password
                            </label>
                            <Link
                                to="/forgot-password"
                                className="text-xs font-medium text-blue-600 hover:text-blue-500 hover:underline transition-all"
                            >
                                Forgot password?
                            </Link>
                        </div>
                        <input
                            type="password"
                            name="password"
                            id="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="••••••••"
                            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
                        />
                    </div>

                    {/* Error message */}
                    {message && (
                        <div className="text-red-600 text-sm font-medium bg-red-50 p-3 rounded-lg border border-red-100 flex items-center gap-2">
                            <span>⚠️</span> {message}
                        </div>
                    )}

                    {/* Action Button */}
                    <button className="w-full mt-2 cursor-pointer bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg shadow-sm shadow-blue-100 transition-colors text-sm">
                        Sign In
                    </button>
                </form>

                {/* Footer section */}
                <p className="text-center text-sm text-slate-600 pt-2">
                    Don't have an account?{" "}
                    <Link
                        to="/register"
                        className="font-medium text-blue-600 hover:text-blue-500 hover:underline transition-all"
                    >
                        Create an account
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default LoginForm;
