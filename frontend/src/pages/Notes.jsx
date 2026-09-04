// inside Notes.jsx
import { useState } from "react";
import CreateNoteForm from "../components/note/CreateNoteForm";
import NotesList from "../components/note/NotesList";

const Notes = () => {
    const [notes, setNotes] = useState([]);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Controls mobile drawer

    return (
        <div className="flex h-screen w-full bg-slate-50 overflow-hidden relative">
            {/* MOBILE SIDEBAR OVERLAY PANEL */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-slate-900/40 z-40 md:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* SIDEBAR: Slide-out on mobile, permanent on desktop */}
            <aside
                className={`
                fixed inset-y-0 left-0 w-80 bg-white border-r border-slate-200 z-50 transition-transform duration-200 ease-in-out transform
                ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
                md:relative md:translate-x-0 md:flex md:flex-col shrink-0 overflow-y-auto
            `}
            >
                <div className="p-4 border-b border-slate-100 flex justify-between items-center">
                    <div>
                        <h2 className="text-xl font-bold text-slate-800">
                            Your Notebook
                        </h2>
                        <p className="text-xs text-slate-400 mt-1">
                            {notes.length} notes available
                        </p>
                    </div>
                    {/* Mobile Close Button */}
                    <button
                        onClick={() => setIsSidebarOpen(false)}
                        className="md:hidden p-2 text-slate-400 hover:text-slate-600 text-sm font-medium"
                    >
                        Close
                    </button>
                </div>

                <div className="p-2">
                    <NotesList notes={notes} setNotes={setNotes} />
                </div>
            </aside>

            {/* MAIN CONTENT WRAPPER */}
            <main className="flex-1 overflow-y-auto bg-white p-6 md:p-12">
                {/* Floating Navigation Menu Trigger Button for Mobile Screens */}
                <button
                    onClick={() => setIsSidebarOpen(true)}
                    className="md:hidden mb-6 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-xs rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                    ☰ View All Notes
                </button>

                <div className="max-w-3xl mx-auto">
                    <CreateNoteForm setNotes={setNotes} />
                </div>
            </main>
        </div>
    );
};

export default Notes;
