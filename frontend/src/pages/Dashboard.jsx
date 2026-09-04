import { useContext, useEffect, useState } from "react";
import AuthContext from "../context/AuthContext";
import { Link } from "react-router-dom";
import ErrorComponent from "../components/ErrorComponent";
import { getNotes } from "../services/notesServices";
import ToastContext from "../context/ToastContext";

const Dashboard = () => {
    const { user, logout } = useContext(AuthContext);
    const [notes, setNotes] = useState([]);
    const [message, setMessage] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const { showToast } = useContext(ToastContext);

    useEffect(() => {
        const getTotalNotes = async () => {
            try {
                setIsLoading(true);
                const result = await getNotes();

                if (result.success) {
                    setNotes(result.data);
                    return;
                }
                setMessage(result.error);
            } catch (error) {
                console.error(error);
                setMessage("Failed to load notes. Please try again.");
            } finally {
                setIsLoading(false);
            }
        };

        getTotalNotes();
    }, []);

    // Get the most recent note safely
    const recentNote = notes && notes.length > 0 ? notes[0] : null;

    async function handleLogout() {
        try {
            const result = await logout();

            if (result.success) {
                setMessage(null);

                showToast(result.message);
                return;
            }
            setMessage(result.error);
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            {/* Header Section */}
            <header className="flex justify-between items-center border-b border-slate-200 pb-5">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800">
                        Dashboard
                    </h1>
                    <p className="text-slate-500 text-sm mt-1">
                        Manage your account and workspace
                    </p>
                </div>

                <div className="flex items-center gap-4">
                    <div className="text-right">
                        <p className="font-semibold text-slate-700 flex items-center gap-2 justify-end">
                            <span>👤</span> {user?.name || "User"}
                        </p>
                        <p className="text-xs text-slate-400">
                            {user?.email || "Logged in"}
                        </p>
                    </div>
                    <button
                        className="bg-red-500 hover:bg-red-600 transition-colors py-2 px-4 text-sm font-medium cursor-pointer rounded-md text-white shadow-sm"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>
                </div>
            </header>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                {/* Welcome Card */}
                <div className="md:col-span-2 bg-linear-to-r from-blue-50 to-indigo-50 border border-blue-100 p-6 rounded-xl shadow-sm">
                    <h2 className="text-xl font-bold text-slate-800 mb-2">
                        Welcome back, {user?.name || "friend"}! 👋
                    </h2>
                    <p className="text-slate-600">
                        Keep your thoughts organized and accessible. Everything
                        you need is right at your fingertips.
                    </p>
                </div>

                {/* Notes Quick Link Card */}
                <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm flex flex-col justify-between">
                    <div>
                        <div className="text-2xl mb-2">📝</div>
                        <h3 className="text-lg font-bold text-slate-800">
                            Your Notes
                        </h3>
                        <p className="text-slate-500 text-sm mt-1">
                            Create, edit, and manage all your notes.
                        </p>
                    </div>

                    <Link
                        to="/notes"
                        className="mt-6 inline-block text-center bg-indigo-600 hover:bg-indigo-700 transition-colors text-white font-medium py-2.5 px-4 rounded-md shadow-sm text-sm"
                    >
                        Open Notes
                    </Link>
                </div>
            </div>

            {/* Error Component Layout */}
            <div className="mt-6">
                {message && <ErrorComponent message={message} />}
            </div>

            {/* Stats and Recent Updates Layout Section */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
                {/* Total Notes Stat Card */}
                <div className="flex items-center gap-4 p-4 border border-slate-200 rounded-xl shadow-xs bg-white">
                    <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600 text-xl">
                        📁
                    </div>
                    <div>
                        <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                            Total Notes
                        </p>
                        {isLoading ? (
                            <div className="h-7 w-12 bg-slate-200 rounded-sm animate-pulse mt-1"></div>
                        ) : (
                            <p className="text-2xl font-bold text-slate-800 mt-0.5">
                                {notes.length}
                            </p>
                        )}
                    </div>
                </div>

                {/* FIXED: Conditional rendering prevents reading undefined '_id' */}
                {recentNote ? (
                    <Link
                        to={`/notes/${recentNote._id}`}
                        className="sm:col-span-2 flex items-center gap-4 p-4 border border-slate-200 rounded-xl shadow-xs bg-white hover:border-indigo-200 transition-colors"
                    >
                        <div className="p-2 bg-amber-50 rounded-lg text-amber-600 text-xl">
                            ✨
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                                Recent Updated Note
                            </p>
                            <p className="text-sm font-semibold text-slate-800 mt-1 truncate">
                                {recentNote.title || "Untitled Note"}
                            </p>
                        </div>
                    </Link>
                ) : (
                    <div className="sm:col-span-2 flex items-center gap-4 p-4 border border-slate-200 rounded-xl shadow-xs bg-white">
                        <div className="p-2 bg-slate-50 rounded-lg text-slate-400 text-xl">
                            ✨
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                                Recent Updated Note
                            </p>
                            {isLoading ? (
                                <div className="h-5 w-3/4 bg-slate-200 rounded-sm animate-pulse mt-2"></div>
                            ) : (
                                <p className="text-sm text-slate-400 mt-1 italic">
                                    No notes created yet
                                </p>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
