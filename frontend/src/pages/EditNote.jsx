import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { EditNoteById, getNoteById } from "../services/notesServices";
import ErrorComponent from "../components/ErrorComponent";
import RichTextEditor from "../components/editor/RichTextEditor";
import ToastContext from "../context/ToastContext";

const EditNote = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const {showToast} = useContext(ToastContext);

    const initialContentState = {
        type: "doc",
        content: [
            {
                type: "paragraph",
            },
        ],
    };

    const [formData, setFormData] = useState({
        title: "",
        content: initialContentState,
    });

    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        const fillEditForm = async () => {
            try {
                const result = await getNoteById(id);

                if (result.success) {
                    const { data } = result;
                    setFormData({
                        title: data.title || "",
                        content: data.content || initialContentState,
                    });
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

        fillEditForm();
    }, [id]);

    function handleChange(e) {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.title.trim()) {
            setMessage("Please enter a note title");
            return;
        }

        try {
            setIsSubmitting(true);
            const result = await EditNoteById(id, formData);

            if (result.success) {
                const note = result.data;
                navigate(`/notes/${note._id}`);

                showToast(result.message);

                return;
            }
            setMessage(result.error);
        } catch (error) {
            console.error(error);
        } finally {
            setIsSubmitting(false);
        }
    };

    // Cohesive Loading Animation matching your details page architecture
    if (loading) {
        return (
            <div className="max-w-3xl mx-auto mt-20 px-4 animate-pulse">
                <div className="h-8 bg-slate-200 rounded w-1/3 mb-8"></div>
                <div className="h-12 bg-slate-200 rounded w-3/4 mb-6"></div>
                <div className="h-64 bg-slate-200 rounded w-full"></div>
            </div>
        );
    }

    if (!loading && message && !formData.title) {
        return (
            <div className="max-w-3xl mx-auto mt-10 px-4">
                <ErrorComponent message={message} />
            </div>
        );
    }

    return (
        <main className="w-full max-w-3xl mx-auto px-4 py-10">
            {/* Header / Context section */}
            <div className="mb-8 border-b border-slate-100 pb-4 flex justify-between items-center">
                <div>
                    <h2 className="text-sm font-semibold tracking-wider uppercase text-slate-400">
                        Workspace
                    </h2>
                    <p className="text-xs text-slate-500">
                        Modifying saved entry
                    </p>
                </div>
                <Link
                    to={`/notes/${id}`}
                    className="text-xs font-medium text-slate-400 hover:text-slate-600 transition-colors"
                >
                    Cancel Editing
                </Link>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Borderless Document Title Input */}
                <div className="w-full">
                    <input
                        type="text"
                        name="title"
                        onChange={handleChange}
                        value={formData.title}
                        id="title"
                        autoComplete="off"
                        placeholder="Untitled Note"
                        className="w-full bg-transparent text-4xl font-extrabold text-slate-900 placeholder-slate-300 border-none p-0 focus:outline-none focus:ring-0 tracking-tight"
                    />
                </div>

                <div className="min-h-87.5 rounded-xl border border-slate-200 bg-white shadow-sm p-2 focus-within:border-slate-300 focus-within:shadow-md transition-all duration-200">
                    <RichTextEditor
                        value={formData.content}
                        onContentChange={(content) => {
                            setFormData({
                                ...formData,
                                content,
                            });
                        }}
                    />
                </div>

                {/* Status Message Placement */}
                {message && (
                    <div className="rounded-lg bg-red-50 p-1">
                        <ErrorComponent message={message} />
                    </div>
                )}

                {/* Form Footer Action panel */}
                <div className="flex items-center justify-end pt-4 border-t border-slate-100 gap-3">
                    <Link
                        to={`/notes/${id}`}
                        className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
                    >
                        Discard Changes
                    </Link>
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="px-5 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 rounded-lg shadow-sm transition-colors duration-150 cursor-pointer flex items-center gap-2"
                    >
                        {isSubmitting ? "Saving..." : "Save Changes"}
                    </button>
                </div>
            </form>
        </main>
    );
};

export default EditNote;
