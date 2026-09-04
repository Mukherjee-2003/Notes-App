import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

const NoteRenderer = ({ content }) => {
    const editor = useEditor({
        extensions: [StarterKit],
        content,
        editable: false,
    });

    if (!editor) {
        return null;
    }

    return <EditorContent editor={editor} />;
};

export default NoteRenderer;
