import mongoose from "mongoose";

export interface IUser {
    _id?: any;
    name: string;
    email: string;
    password: string;
    emailVerified: boolean;
    role: "USER" | "ADMIN";
}

const userSchema = new mongoose.Schema<IUser>(
    {
        name: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
        },
        password: {
            type: String,
            required: true,
        },
        emailVerified: {
            type: Boolean,
            default: false,
        },
        role: {
            type: String,
            enum: ["USER", "ADMIN"],
            default: "USER",
        },
    },
    { timestamps: true, versionKey: false },
);

const User = mongoose.model<IUser>("User", userSchema);

export default User;
