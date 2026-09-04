import mongoose from "mongoose";
import type { TipTapNode } from "../types/TipTap.js";

export interface INote {
    title: string;
    content: TipTapNode;
    owner: mongoose.Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}

const noteSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },
        content: {
            type: mongoose.Schema.Types.Mixed,
            required: true,
        },
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },
    },
    {
        timestamps: true,
        versionKey: false,
    },
);

const Note = mongoose.model<INote>("Note", noteSchema);

export default Note;
