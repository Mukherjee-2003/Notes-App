import Note from "../models/note.model.js";
import extractTipTapNode from "../utils/extractNoteText.js";
import summarizeNote from "./ai.service.js";

class NoteService {
    async createNote(data: { title: string; content: string }, user: string) {
        const { title, content } = data;

        const contentFallBack = content || "";

        const createdNote = new Note({
            title,
            content: contentFallBack,
            owner: user,
        });

        await createdNote.save();

        return createdNote;
    }

    async getUserNotes(user: string) {
        const notes = await Note.find({ owner: user }).sort({ updatedAt: -1 });

        return notes;
    }

    async getNoteById(user: string, noteId: string) {
        const note = await Note.findOne({ _id: noteId, owner: user });
        return note;
    }

    async updateNote(
        user: string,
        noteId: string,
        data: { title: string; content: string },
    ) {
        const { title, content } = data;

        const updatedNote = await Note.findOneAndUpdate(
            {
                _id: noteId,
                owner: user,
            },
            {
                title,
                content,
            },
            { returnDocument: "after", runValidators: true },
        );

        return updatedNote;
    }

    async deleteNote(user: string, noteId: string) {
        const deletedNote = await Note.findOneAndDelete({
            _id: noteId,
            owner: user,
        });

        return deletedNote;
    }

    async generateNoteSummary(text: string) {
        const summary = await summarizeNote(text);

        return summary;
    }
}

export default new NoteService();
