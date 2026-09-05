import { useContext, useState } from "react";
import ErrorComponent from "../ErrorComponent";
import { createNote } from "../../services/notesServices";
import RichTextEditor from "../editor/RichTextEditor";
import ToastContext from "../../context/ToastContext";

const CreateNoteForm = ({ setNotes }) => {
    // Initial schema kept in a separate constant to easily handle flawless form resets
    const initialContentState = {
        type: "doc",
        content: [
            {
                type: "paragraph",
            },
        ],
    };

    const { showToast } = useContext(ToastContext);

    const [formData, setFormData] = useState({
        title: "",
        content: initialContentState,
    });

    const [message, setMessage] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formKey, setFormKey] = useState(0);

    function handleChange(e) {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        if (!formData.title.trim()) {
            setMessage("Please enter a note title");
            return;
        }

        try {
            setIsSubmitting(true);
            const result = await createNote(formData);

            if (result.success) {
                const newNote = result.data;
                setNotes((prev) => [...prev, newNote]);

                setFormData({
                    title: "",
                    content: initialContentState,
                });

                setFormKey((prev) => prev + 1);

                setMessage(null);

                showToast(result.message);
                return;
            }

            setMessage(result.error);
        } catch (error) {
            console.error(error);
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <main className="w-full max-w-3xl mx-auto px-4 py-10">
            {/* Header / Intro section */}
            <div className="mb-8 border-b border-slate-100 pb-4 flex justify-between items-center">
                <div>
                    <h2 className="text-sm font-semibold tracking-wider uppercase text-slate-400">
                        Workspace
                    </h2>
                    <p className="text-xs text-slate-500">
                        Drafting a new entry
                    </p>
                </div>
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

                {/* Editor Container Panel */}
                <div className="min-h-87.5 rounded-xl border border-slate-200 bg-white shadow-sm p-2 focus-within:border-slate-300 focus-within:shadow-md transition-all duration-200">
                    <RichTextEditor
                    key={formKey}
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
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="px-5 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 rounded-lg shadow-sm transition-colors duration-150 cursor-pointer flex items-center gap-2"
                    >
                        {isSubmitting ? "Creating..." : "Save Note"}
                    </button>
                </div>
            </form>
        </main>
    );
};

export default CreateNoteForm;
