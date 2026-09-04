import authHelper from "../helper/auth.helper.js";
import User from "../models/user.model.js";
import AppError from "../utils/AppError.js";
import type AccessTokenPayload from "../types/AccessTokenPayload.js";
import {
    generateRefreshToken,
    hashEmailVerificationToken,
    hashRefreshToken,
    hashResetPasswordToken,
} from "../utils/token.js";
import RefreshToken from "../models/refreshToken.model.js";
import emailVerificationService from "./emailVerification.service.js";
import EmailVerificationToken from "../models/emailVerificationToken.model.js";
import passwordResetService from "./passwordReset.service.js";
import ResetPasswordToken from "../models/resetPasswordToken.js";

class AuthService {
    async createUser(data: { name: string; email: string; password: string }) {
        const { name, email, password } = data;

        const existUser = await User.findOne({ email });

        if (existUser) {
            throw new AppError("User already Exists", 409);
        }

        // * hash password
        const hashedPassword = await authHelper.hashPassword(password);

        const createdUser = await User.create({
            name,
            email,
            password: hashedPassword,
        });

        const verificationToken =
            await emailVerificationService.createEmailVerificationToken(
                createdUser._id.toString(),
            );

        await emailVerificationService.sendVerificationMail(
            createdUser.email,
            verificationToken,
        );

        const { password: userPassword, ...userResponse } =
            createdUser.toObject();

        return userResponse;
    }

    async markEmailVerified(token: string) {
        const tokenHash = hashEmailVerificationToken(token);

        const tokenData = await EmailVerificationToken.findOne({ tokenHash });

        if (!tokenData) {
            throw new AppError(
                "Token invalid or expired, verification Failed",
                400,
            );
        }

        if (tokenData.expiresAt < new Date()) {
            throw new AppError(
                " Token invalid or expired, verification Failed",
                400,
            );
        }

        const user = await User.findById(tokenData.user);

        if (!user) {
            throw new AppError("User not Found", 404);
        }

        if (user.emailVerified) {
            throw new AppError("Email already verified", 400);
        }

        user.emailVerified = true;
        await user.save();

        await EmailVerificationToken.findOneAndDelete({ tokenHash });

        return true;
    }

    async loginUser(data: { email: string; password: string }) {
        const { email, password } = data;

        const existUser = await User.findOne({ email });

        if (!existUser) {
            throw new AppError("Invalid email or password", 401);
        }

        const isMatch: boolean = await authHelper.comparePassword(
            password,
            existUser.password,
        );

        if (!isMatch) {
            throw new AppError("Invalid email or password", 401);
        }

        if (!existUser.emailVerified) {
            throw new AppError(
                "Please verify your email before logging in",
                403,
            );
        }

        const accessToken = authHelper.generateAccessToken(existUser);
        const refreshToken = generateRefreshToken();

        const hashedRefreshToken = hashRefreshToken(refreshToken);
        const tokenExpiry = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

        await RefreshToken.create({
            user: existUser._id,
            tokenHash: hashedRefreshToken,
            expiresAt: tokenExpiry,
        });

        const { password: userPassword, ...userResponse } =
            existUser.toObject();

        return {
            accessToken,
            refreshToken,
            userResponse,
        };
    }

    async dashboard(data: AccessTokenPayload) {
        const user = await User.findById(data._id);

        if (!user) {
            throw new AppError("User not found", 404);
        }

        const { password, ...userResponse } = user.toObject();

        return userResponse;
    }

    async authRefresh(token: string) {
        const hashedRefreshToken = hashRefreshToken(token);

        const refreshTokenData = await RefreshToken.findOne({
            tokenHash: hashedRefreshToken,
        });

        if (!refreshTokenData) {
            throw new AppError("Please Login to continue", 401);
        }

        if (refreshTokenData.expiresAt < new Date()) {
            throw new AppError("Please Login to Continue", 401);
        }

        //* find user
        const user = await User.findById(refreshTokenData.user);

        if (!user) {
            throw new AppError("User not found", 404);
        }

        const newRefreshToken = generateRefreshToken();
        const newRefreshTokenHash = hashRefreshToken(newRefreshToken);

        refreshTokenData.tokenHash = newRefreshTokenHash;
        refreshTokenData.expiresAt = new Date(
            Date.now() + 7 * 24 * 60 * 60 * 1000,
        );
        await refreshTokenData.save();

        const newAccessToken = authHelper.generateAccessToken(user);

        return {
            newAccessToken,
            newRefreshToken,
        };
    }

    async logout(refreshToken: string) {
        const hashedToken = hashRefreshToken(refreshToken);

        await RefreshToken.findOneAndDelete({ tokenHash: hashedToken });

        return true;
    }

    async forgotPassword(email: string) {
        const user = await User.findOne({ email });

        if (!user) {
            throw new AppError("User not found", 404);
        }

        const resetToken = await passwordResetService.createPasswordResetToken(
            user._id.toString(),
        );

        await passwordResetService.sendPasswordResetMail(
            user.email,
            resetToken,
        );

        return true;
    }

    async resetUserPassword(token: string, password: string) {
        const hashedToken = hashResetPasswordToken(token);

        const resetTokenData = await ResetPasswordToken.findOne({
            tokenHash: hashedToken,
        });

        if (!resetTokenData) {
            throw new AppError(
                "Token invalid  or expired, password reset failed",
                400,
            );
        }

        if (resetTokenData.expiresAt < new Date()) {
            throw new AppError(
                "Token invalid or expired,  password reset failed",
                400,
            );
        }

        const user = await User.findById(resetTokenData.user);

        if (!user) {
            throw new AppError("User not Found", 404);
        }

        const hashedPassword = await authHelper.hashPassword(password);

        user.password = hashedPassword;
        await user.save();

        await ResetPasswordToken.findOneAndDelete({
            tokenHash: hashedToken,
        });

        return;
    }
}

export default new AuthService();
