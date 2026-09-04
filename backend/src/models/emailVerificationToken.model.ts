import mongoose from "mongoose";

export interface IEmailVerifyToken {
    user: mongoose.Types.ObjectId;
    tokenHash: string;
    expiresAt: Date;
}

const emailVerificationTokenSchema = new mongoose.Schema(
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

const EmailVerificationToken = mongoose.model<IEmailVerifyToken>(
    "EmailVerificationToken",
    emailVerificationTokenSchema,
);

export default EmailVerificationToken;
