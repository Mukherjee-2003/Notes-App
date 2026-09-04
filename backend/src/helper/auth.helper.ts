import dotenv from "dotenv";
dotenv.config();
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import type AccessTokenPayload from "../types/AccessTokenPayload.js";
import type { IUser } from "../models/user.model.js";

class AuthHelper {
    async hashPassword(password: string) {
        const saltRounds: number = 10;

        const hashedPassword = await bcrypt.hash(password, saltRounds);

        return hashedPassword;
    }

    async comparePassword(password: string, hash: string) {
        const isMatch = await bcrypt.compare(password, hash);

        return isMatch;
    }

    generateAccessToken(user: IUser) {
        try {
            const secret = process.env.JWT_ACCESS_SECRET;

            if (!secret) {
                throw new Error(
                    "JWT_ACCESS_SECRET is missing from environmental variables.",
                );
            }
            const accessToken = jwt.sign(
                { _id: user._id, role: user.role, type: "ACCESS" },
                secret,
                {
                    expiresIn: "15m",
                },
            );

            return accessToken;
        } catch (error) {
            console.error("Failed generating access token: ", error);
            throw error;
        }
    }

    verifyAccessToken(accessToken: any) {
        try {
            const secret = process.env.JWT_ACCESS_SECRET;

            if (!secret) {
                throw new Error(
                    "JWT_ACCESS_SECRET is missing from environmental variables.",
                );
            }
            const data = jwt.verify(accessToken, secret);

            return data;
        } catch (error) {
            return null;
        }
    }
}

export default new AuthHelper();
