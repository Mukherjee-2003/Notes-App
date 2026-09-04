import extractText from "../../utils/extractText";
import { Link } from "react-router-dom";

const NoteCard = ({ note }) => {
    const text = extractText(note.content);
    const preview = text.length > 150 ? `${text.slice(0, 150)}...` : text;
    const date = new Date(note.createdAt).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
    });

    return (
        <Link to={`/notes/${note._id}`} key={note._id} className="block group">
            <div className="flex flex-col h-full border border-slate-200 p-6 rounded-xl bg-white shadow-sm transition-all duration-200 hover:shadow-md hover:-translate-y-1 hover:border-slate-300">
                {/* Title */}
                <h4 className="text-lg font-semibold text-slate-800 transition-colors group-hover:text-red-400">
                    {note.title || "Untitled Note"}
                </h4>


                <p className="mt-2 text-sm text-slate-600 line-clamp-3 grow">
                    {preview || (
                        <span className="italic text-slate-400">
                            No content
                        </span>
                    )}
                </p>

                <div className="mt-6 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                    <span>Created</span>
                    <time dateTime={note.createdAt}>{date}</time>
                </div>
            </div>
        </Link>
    );
};

export default NoteCard;
