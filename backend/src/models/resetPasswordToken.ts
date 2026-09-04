import mongoose from "mongoose";
import { string } from "zod";

interface IResetPasswordToken {
    user: mongoose.Types.ObjectId;
    tokenHash: string;
    expiresAt: Date;
}

const resetPasswordSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        tokenHash: {
            type: String,
            required: true,
            unique: true,
        },
        expiresAt: {
            type: Date,
            required: true,
            expires: 0,
        },
    },
    {
        timestamps: true,
        versionKey: false,
    },
);

const ResetPasswordToken = mongoose.model<IResetPasswordToken>(
    "ResetPasswordToken",
    resetPasswordSchema,
);

export default ResetPasswordToken;
