import type { Request, Response, NextFunction } from "express";

import type AuthenticatedRequest from "../types/AuthenticatedRequest.js";
import AppError from "../utils/AppError.js";
import noteService from "../services/note.service.js";
import extractTipTapNode from "../utils/extractNoteText.js";

class NoteController {
    async create(req: AuthenticatedRequest, res: Response, next: NextFunction) {
        try {
            const user = req.user?._id || null;

            if (!user) {
                throw new AppError("User not found", 401);
            }

            const { title, content } = req.body;

            if (!title?.trim() || !content?.trim()) {
                throw new AppError("All fields are required", 400);
            }

            const createdNote = await noteService.createNote(
                { title, content },
                user,
            );

            return res.status(200).json({
                success: true,
                message: "Note Created!",
                data: createdNote,
            });
        } catch (error) {
            next(error);
        }
    }

    async list(req: AuthenticatedRequest, res: Response, next: NextFunction) {
        try {
            const user = req.user?._id || null;

            if (!user) {
                throw new AppError("User not found", 401);
            }

            const notes = await noteService.getUserNotes(user);

            return res.status(200).json({
                success: true,
                message: "Notes fetched successfully",
                total: notes.length,
                data: notes,
            });
        } catch (error) {
            next(error);
        }
    }

    async singleNote(
        req: AuthenticatedRequest,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const user = req.user?._id || null;
            const noteId = req.params.id as string;

            if (!noteId) {
                throw new AppError("Note not found", 404);
            }

            if (!user) {
                throw new AppError("User not found", 401);
            }

            if (!noteId) {
                throw new AppError("Note not found", 404);
            }

            const note = await noteService.getNoteById(user, noteId);

            if (!note) {
                throw new AppError("Note not found", 404);
            }

            return res.status(200).json({
                success: true,
                message: "Note fetched successfully",
                data: note,
            });
        } catch (error) {
            next(error);
        }
    }

    async update(req: AuthenticatedRequest, res: Response, next: NextFunction) {
        try {
            const user = req.user?._id || null;

            if (!user) {
                throw new AppError("User not found", 401);
            }
            const noteId = (req.params.id as string);

            if (!noteId) {
                throw new AppError("Note not found", 404);
            }

            const updatedNote = await noteService.updateNote(
                user,
                noteId,
                req.body,
            );

            if (!updatedNote) {
                return res.status(404).json({
                    success: false,
                    message: "Note not found",
                });
            }

            return res.status(200).json({
                success: true,
                message: "Note updated!",
                data: updatedNote,
            });
        } catch (error) {
            next(error);
        }
    }

    async delete(req: AuthenticatedRequest, res: Response, next: NextFunction) {
        try {
            const user = req.user?._id || null;

            if (!user) {
                throw new AppError("User not found", 401);
            }
            const noteId = (req.params.id as string);

            if (!noteId) {
                throw new AppError("Note not found", 404);
            }

            const deletedNote = await noteService.deleteNote(user, noteId);

            if (!deletedNote) {
                throw new AppError("Note not found", 404);
            }

            return res.status(200).json({
                success: true,
                message: "Note deleted!",
                data: deletedNote,
            });
        } catch (error) {
            next(error);
        }
    }

    async summaryAI(
        req: AuthenticatedRequest,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const user = req.user?._id || null;
            const noteId = (req.params.id as string);

            if (!user) {
                throw new AppError("User not found", 401);
            }
            if (!noteId) {
                throw new AppError("Note not found", 404);
            }

            const note = await noteService.getNoteById(user, noteId);

            if (!note) {
                throw new AppError("Note not found", 404);
            }

            const text = extractTipTapNode(note.content);

            const summary = await noteService.generateNoteSummary(text);

            return res.status(200).json({
                success: true,
                message: "Ai summary generated successfully!",
                data: summary,
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new NoteController();
