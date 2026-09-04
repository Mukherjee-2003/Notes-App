import { useEffect, useState } from "react";
import { getNotes } from "../../services/notesServices";
import ErrorComponent from "../ErrorComponent";
import NoteCard from "./NoteCard";

const NotesList = ({ notes, setNotes }) => {
    const [message, setMessage] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const renderNotes = async () => {
            try {
                const result = await getNotes();

                if (result.success) {
                    setNotes(result.data);
                    setMessage(null);
                } else {
                    setMessage(result.error);
                }
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        renderNotes();
    }, [setNotes]);

    // Clean padding adjustments for the sidebar container boundaries
    if (loading) {
        return (
            <div className="p-4 space-y-3 animate-pulse">
                <div className="h-16 bg-slate-100 rounded-lg w-full"></div>
                <div className="h-16 bg-slate-100 rounded-lg w-full"></div>
                <div className="h-16 bg-slate-100 rounded-lg w-full"></div>
            </div>
        );
    }

    if (message) {
        return (
            <div className="p-4">
                <ErrorComponent message={message} />
            </div>
        );
    }

    if (!loading && !message && notes.length === 0) {
        return (
            <div className="p-4 text-center">
                <p className="text-sm text-slate-400 italic">
                    No notes created yet.
                </p>
            </div>
        );
    }

    return (
        // Changed grid-cols-3 to grid-cols-1 to sit cleanly inside the sidebar frame
        <div className="flex flex-col gap-2 p-2 w-full">
            {notes.map((note) => (
                <NoteCard key={note._id} note={note} />
            ))}
        </div>
    );
};

export default NotesList;
