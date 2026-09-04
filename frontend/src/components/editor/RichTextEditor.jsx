import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import { useEffect } from "react";

const RichTextEditor = ({ value, onContentChange }) => {
    const editor = useEditor({
        extensions: [
            StarterKit,
            Placeholder.configure({
                placeholder: "Type your notes here...",
                emptyEditorClass: "is-editor-empty",
            }),
        ],
        content: value,
        editorProps: {
            attributes: {
                class: "min-h-[150px] focus:outline-none p-4 text-slate-800 prose max-w-none",
            },
        },
        onUpdate: ({ editor }) => {
            onContentChange(editor.getJSON());
        },
    });

    // useEffect(() => {
    //     if (!editor || !value) {
    //         return;
    //     }

    //     editor.commands.setContent(value, {
    //         emitUpdate: false,
    //     });
    // }, [editor, value]);

    if (!editor) {
        return null;
    }

    return (
        <div className="w-full border-slate-300 border rounded-lg bg-white overflow-hidden shadow-sm focus-within:ring-2 focus-within:ring-indigo-500 transition-all focus:border-indigo-500">
            <div className="bg-slate-50 border-b border-slate-200 p-3 flex flex-wrap gap-2 items-center">
                <button
                    type="button"
                    title="Italic (Ctrl+I)"
                    className={`border text-sm font-semibold rounded-md px-3 py-1.5 transition-colors cursor-pointer ${
                        editor.isActive("italic")
                            ? "bg-slate-800 text-white border-slate-800"
                            : "bg-white border-slate-300 text-slate-700 hover:bg-slate-100"
                    }`}
                    onClick={() => {
                        editor.chain().focus().toggleItalic().run();
                    }}
                >
                    <i>I</i>
                </button>
                <button
                    type="button"
                    title="Strikethrough (Ctrl+Shift+X)"
                    className={`border text-sm font-semibold rounded-md px-3 py-1.5 transition-colors cursor-pointer ${
                        editor.isActive("strike")
                            ? "bg-slate-800 text-white border-slate-800"
                            : "bg-white border-slate-300 text-slate-700 hover:bg-slate-100"
                    }`}
                    onClick={() => {
                        editor.chain().focus().toggleStrike().run();
                    }}
                >
                    <span className="line-through">S</span>
                </button>
                <button
                    type="button"
                    title="Bold (Ctrl+B)"
                    className={`border text-sm font-semibold rounded-md px-3 py-1.5 transition-colors cursor-pointer ${
                        editor.isActive("bold")
                            ? "bg-slate-800 text-white border-slate-800"
                            : "bg-white border-slate-300 text-slate-700 hover:bg-slate-100"
                    }`}
                    onClick={() => {
                        editor.chain().focus().toggleBold().run();
                    }}
                >
                    <b>B</b>
                </button>
                <button
                    type="button"
                    title="Heading 1 (Ctrl+Alt+1)"
                    className={`border text-sm font-semibold rounded-md px-3 py-1.5 transition-colors cursor-pointer ${
                        editor.isActive("heading", { level: 1 })
                            ? "bg-slate-800 text-white border-slate-800"
                            : "bg-white border-slate-300 text-slate-700 hover:bg-slate-100"
                    }`}
                    onClick={() => {
                        editor
                            .chain()
                            .focus()
                            .toggleHeading({ level: 1 })
                            .run();
                    }}
                >
                    H₁
                </button>
                <button
                    type="button"
                    title="Heading 2 (Ctrl+Alt+2)"
                    className={`border text-sm font-semibold rounded-md px-3 py-1.5 transition-colors cursor-pointer ${
                        editor.isActive("heading", { level: 2 })
                            ? "bg-slate-800 text-white border-slate-800"
                            : "bg-white border-slate-300 text-slate-700 hover:bg-slate-100"
                    }`}
                    onClick={() => {
                        editor
                            .chain()
                            .focus()
                            .toggleHeading({ level: 2 })
                            .run();
                    }}
                >
                    H₂
                </button>
                <button
                    type="button"
                    title="Heading 3 (Ctrl+Alt+3)"
                    className={`border text-sm font-semibold rounded-md px-3 py-1.5 transition-colors cursor-pointer ${
                        editor.isActive("heading", { level: 3 })
                            ? "bg-slate-800 text-white border-slate-800"
                            : "bg-white border-slate-300 text-slate-700 hover:bg-slate-100"
                    }`}
                    onClick={() => {
                        editor
                            .chain()
                            .focus()
                            .toggleHeading({ level: 3 })
                            .run();
                    }}
                >
                    H₃
                </button>
                <button
                    type="button"
                    title="Bullet List (Ctrl+Shift+8)"
                    className={`border text-sm font-semibold rounded-md px-3 py-1.5 transition-colors cursor-pointer ${
                        editor.isActive("bulletList")
                            ? "bg-slate-800 text-white border-slate-800"
                            : "bg-white border-slate-300 text-slate-700 hover:bg-slate-100"
                    }`}
                    onClick={() => {
                        editor.chain().focus().toggleBulletList().run();
                    }}
                >
                    •
                </button>
                <button
                    type="button"
                    title="Numbered List (Ctrl+Shift+7)"
                    className={`border text-sm font-semibold rounded-md px-3 py-1.5 transition-colors cursor-pointer ${
                        editor.isActive("orderedList")
                            ? "bg-slate-800 text-white border-slate-800"
                            : "bg-white border-slate-300 text-slate-700 hover:bg-slate-100"
                    }`}
                    onClick={() => {
                        editor.chain().focus().toggleOrderedList().run();
                    }}
                >
                    1.
                </button>
            </div>

            <div className="cursor-text">
                <EditorContent editor={editor} />
            </div>
        </div>
    );
};

export default RichTextEditor;
