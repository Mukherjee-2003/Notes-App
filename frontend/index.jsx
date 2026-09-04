import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

const RichTextEditor = ({ value, onContentChange }) => {
    const editor = useEditor({
        extensions: [StarterKit],
        content: value,

        // Use editorProps to inject Tailwind classes directly into the hidden text canvas
        editorProps: {
            attributes: {
                class: [
                    "focus:outline-none", // Crucial: Removes the default, ugly chrome/safari focus ring around the text area
                    "min-h-[150px]", // Gives the editor a fixed minimum height so it feels like an open textarea layout
                    "p-4", // Inserts inner breathing room so characters don't hug the container edge
                    "text-slate-800", // Sets a softer, professional off-black color for readability
                    "prose max-w-none", // Automatically styles sub-elements like lists, quotes, and links natively
                ].join(" "),
            },
        },
        onUpdate: ({ editor }) => {
            onContentChange(editor.getJSON());
        },
    });

    if (!editor) {
        return null;
    }

    return (
        /* 
           OUTER CONTAINER WRAPPER
           - w-full: Spans the full horizontal width of its parent block.
           - border border-slate-300: Creates a crisp outline defining the editor layout boundaries.
           - rounded-lg: Softens the layout with modern, curved outer edges.
           - bg-white: Explicit light surface background color to cleanly separate text from structural backdrops.
           - shadow-sm: Applies a subtle elevation effect so the component visually pops off the page background.
           - overflow-hidden: Encapsulates children elements so inner headers match the container's rounded bounds.
           - focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-indigo-500: Magic classes that light 
             up the entire component box with a sleek indigo glowing border the instant your user clicks into the text field.
           - transition-all: Smoothly blends color transitions when focus indicators activate.
        */
        <div className="w-full border border-slate-300 rounded-lg shadow-sm bg-white overflow-hidden focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-indigo-500 transition-all">
            {/* 
               TOOLBAR CONTAINER
               - bg-slate-50: A distinct, muted gray shade to visually partition editing buttons away from typing zones.
               - border-b border-slate-200: A solid separator line cleanly stacking the control shelf above content.
               - p-2: Even structural padding surrounding the button options.
               - flex gap-2 flex-wrap items-center: Keeps toolbar buttons tightly packed, uniformly aligned, and 
                 safely wraps tools down onto a new line if the editor is compressed on mobile views.
            */}
            <div className="bg-slate-50 border-b border-slate-200 p-2 flex gap-2 flex-wrap items-center">
                {/* 
                   DYNAMIC TOOLBAR BUTTON
                   - text-sm font-semibold: Packs a legible, sharp button presentation.
                   - rounded-md px-3 py-1.5: Tailors a compact finger-friendly button click footprint.
                   - transition-colors cursor-pointer: Implements responsive mouse states.
                   - Ternary styling logic checks if bold is active to flip states cleanly.
                */}
                <button
                    className={`border text-sm font-semibold rounded-md px-3 py-1.5 transition-colors cursor-pointer ${
                        editor.isActive("bold")
                            ? "bg-slate-800 text-white border-slate-800" // Filled active visual status
                            : "bg-white border-slate-300 text-slate-700 hover:bg-slate-100" // Unselected default status
                    }`}
                    onClick={() => editor.chain().focus().toggleBold().run()}
                >
                    Bold
                </button>
            </div>

            {/* 
               TEXT CANVAS HOLDER
               - cursor-text: Forces the regular typing beam cursor indicator to display whenever a user hovers 
                 anywhere near the bottom panel empty space, guiding them naturally to click and begin typing.
            */}
            <div className="cursor-text">
                <EditorContent editor={editor} />
            </div>
        </div>
    );
};

export default RichTextEditor;
