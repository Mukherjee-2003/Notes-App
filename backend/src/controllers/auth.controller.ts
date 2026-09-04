import type { Request, Response, NextFunction } from "express";
import type AuthenticatedRequest from "../types/AuthenticatedRequest.js";
import AppError from "../utils/AppError.js";
import authService from "../services/auth.service.js";
import emailService from "../services/email.service.js";
import type { CookieOptions } from "express";

class AuthController {
    async register(
        req: Request<{}, {}, { name: string; email: string; password: string }>,
        res: Response<{
            success: true;
            message: string;
            data: object;
        }>,
        next: NextFunction,
    ) {
        try {
            const { name, email, password } = req.body;

            if (!email?.trim() || !password?.trim() || !name?.trim()) {
                throw new AppError("All fields are required", 400);
            }

            const userResponse = await authService.createUser(req.body);

            return res.status(201).json({
                success: true,
                message:
                    "Registration successful. Please check your email to verify your account.",
                data: userResponse,
            });
        } catch (error) {
            next(error);
        }
    }

    async verifyEmail(req: Request, res: Response, next: NextFunction) {
        try {
            const { token } = req.body;

            if (!token) {
                throw new AppError(
                    " Token invalid or expired, verification Failed",
                    400,
                );
            }

            await authService.markEmailVerified(token);

            return res.status(200).json({
                success: true,
                message: "Verification Successful,login to continue",
            });
        } catch (error) {
            next(error);
        }
    }

    async login(
        req: Request<{}, {}, { email: string; password: string }>,
        res: Response,
        next: NextFunction,
    ) {
        const { email, password } = req.body;

        console.log(req.body);

        if (!email?.trim() || !password?.trim()) {
            throw new AppError("All fields are required", 400);
        }

        const { accessToken, userResponse, refreshToken } =
            await authService.loginUser(req.body);

        const cookieOptions:CookieOptions = {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
        };

        res.cookie("accessToken", accessToken, {
            ...cookieOptions,
            maxAge: 15 * 60 * 1000,
        });
        res.cookie("refreshToken", refreshToken, {
            ...cookieOptions,
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        return res.json({
            success: true,
            message: "Login successful",
            data: userResponse,
        });
    }

    async dashboard(
        req: AuthenticatedRequest,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const data = req?.user;

            if (!data) {
                throw new AppError("Please login to continue", 401);
            }

            const user = await authService.dashboard(data);

            res.json({
                success: true,
                message: "Welcome back user",
                data: user,
                role: data.role,
            });
        } catch (error) {
            next(error);
        }
    }

    async logout(req: Request, res: Response) {
        const refreshToken = req.cookies.refreshToken;

        const result = await authService.logout(refreshToken);

        res.clearCookie("accessToken", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
        });
        res.clearCookie("refreshToken", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
        });

        res.status(200).json({
            success: true,
            message: "You have logged out successfully",
        });
    }

    async authRefresh(req: Request, res: Response, next: NextFunction) {
        try {
            const refreshToken = req.cookies.refreshToken;

            if (!refreshToken) {
                throw new AppError("Session expired, please login again", 401);
            }

            const { newAccessToken, newRefreshToken } =
                await authService.authRefresh(refreshToken);

            const cookieOptions:CookieOptions = {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite:
                    process.env.NODE_ENV === "production" ? "none" : "lax",
            };

            res.cookie("accessToken", newAccessToken, {
                ...cookieOptions,
                maxAge: 15 * 60 * 1000,
            });
            res.cookie("refreshToken", newRefreshToken, {
                ...cookieOptions,
                maxAge: 7 * 24 * 60 * 60 * 1000,
            });

            return res.json({
                success: true,
                message: "Session refreshed successfully",
            });
        } catch (error) {
            next(error);
        }
    }

    async forgotPassword(req: Request, res: Response, next: NextFunction) {
        try {
            const { email } = req.body;

            if (!email) {
                throw new AppError("Email is required", 400);
            }

            await authService.forgotPassword(email);

            return res.status(200).json({
                success: true,
                message: "Password reset link sent, check your email",
            });
        } catch (error) {
            next(error);
        }
    }

    async resetpassword(req: Request, res: Response, next: NextFunction) {
        try {
            const { token, password } = req.body;

            if (!token) {
                throw new AppError(
                    " Token invalid or expired,  verification Failed",
                    400,
                );
            }
            if (!password) {
                throw new AppError("Please enter your new password", 400);
            }

            await authService.resetUserPassword(token, password);

            return res.status(200).json({
                success: true,
                message: "Password reset successfull",
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new AuthController();
