import { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
    deleteNote,
    getNoteById,
    summarizeNote,
} from "../services/notesServices";
import ErrorComponent from "../components/ErrorComponent";
import NoteRenderer from "../components/editor/NoteRenderer";
import ToastContext from "../context/ToastContext";

const NoteDetails = () => {
    const [loading, setLoading] = useState(true);
    const [note, setNote] = useState(null);
    const [message, setMessage] = useState(null);
    const { id } = useParams();
    const navigate = useNavigate();

    const { showToast } = useContext(ToastContext);

    const [summary, setSummary] = useState(null);
    const [isSummarizing, setIsSummarizing] = useState(null);

    useEffect(() => {
        const renderNote = async () => {
            try {
                const result = await getNoteById(id);
                if (result.success) {
                    setNote(result.data);
                    setMessage(null);
                    return;
                }
                setMessage(result.error);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        renderNote();
    }, [id]);

    async function handleDeleteNote() {
        try {
            const confirmed = window.confirm(
                "Are you sure you want to delete this note?",
            );
            if (!confirmed) return;

            const result = await deleteNote(id);
            if (result.success) {
                navigate("/notes");

                showToast(result.message);
                return;
            }
            setMessage(result.error);
        } catch (error) {
            console.error(error);
        }
    }

    async function handleSummarize() {
        try {
            setIsSummarizing(true);

            const result = await summarizeNote(id);

            if (result.success) {
                setSummary(result.data);
                setMessage(null);

                showToast(result.message);
        
                return;
            }

            setMessage(result.error);
        } catch (error) {
            console.error(error);
        } finally {
            setIsSummarizing(false);
        }
    }

    if (loading) {
        return (
            <div className="max-w-3xl mx-auto mt-20 px-4 animate-pulse">
                {/* The Title Bar Placeholder */}
                <div className="h-8 bg-slate-200 rounded w-3/4 mb-6"></div>

                {/* The Paragraph Body Placeholders */}
                <div className="space-y-3">
                    <div className="h-4 bg-slate-200 rounded w-full"></div>
                    <div className="h-4 bg-slate-200 rounded w-5/6"></div>
                    <div className="h-4 bg-slate-200 rounded w-2/3"></div>
                </div>
            </div>
        );
    }

    if (!loading && message) {
        return (
            <div className="max-w-3xl mx-auto mt-10 px-4">
                <ErrorComponent message={message} />
            </div>
        );
    }

    if (note) {
        return (
            <main className="w-full max-w-3xl mx-auto px-4 py-10">
                <Link
                    to="/notes"
                    className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-slate-800 mb-6 transition-colors"
                >
                    ← Back to Notes
                </Link>

                <header className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 pb-6 border-b border-slate-200">
                    <h1 className="text-3xl font-bold text-slate-900 tracking-tight max-w-xl wrap-break-word">
                        {note.title || "Untitled Note"}
                    </h1>

                    <div className="flex items-center gap-2 sm:shrink-0">
                        <Link
                            to={`/notes/${note._id}/edit`}
                            className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50 transition-colors"
                        >
                            Edit
                        </Link>
                        <button
                            onClick={handleDeleteNote}
                            className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg shadow-sm hover:bg-red-700 transition-colors cursor-pointer"
                        >
                            Delete
                        </button>
                        <button
                            type="button"
                            onClick={handleSummarize}
                            disabled={isSummarizing}
                            className="bg-purple-600 px-4 py-2 rounded-md cursor-pointer text-white font-medium disabled:opacity-50"
                        >
                            {isSummarizing
                                ? "Generating Summary..."
                                : "✨ Summarize Note"}
                        </button>
                    </div>
                </header>

                <article className="mt-8 prose prose-slate max-w-none min-h-75">
                    <NoteRenderer content={note.content} />
                </article>
                {summary && (
                    <div className="mt-6 p-5 rounded-lg border border-purple-200 bg-purple-50">
                        <h3 className="text-lg font-bold mb-2">AI Summary</h3>

                        <p className="text-slate-700 whitespace-pre-wrap">
                            {summary}
                        </p>
                    </div>
                )}
            </main>
        );
    }

    return (
        <div className="max-w-md mx-auto mt-20 text-center px-4">
            <div className="p-6 border border-slate-200 rounded-xl bg-slate-50">
                <p className="text-slate-600 font-medium mb-4">
                    Note not found
                </p>
                <Link
                    to="/notes"
                    className="text-sm font-semibold text-red-500 hover:text-red-600"
                >
                    Return to your dashboard →
                </Link>
            </div>
        </div>
    );
};

export default NoteDetails;
