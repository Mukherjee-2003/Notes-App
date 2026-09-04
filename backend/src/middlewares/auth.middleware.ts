import type { Request, Response, NextFunction } from "express";
import AppError from "../utils/AppError.js";
import authHelper from "../helper/auth.helper.js";
import type AuthenticatedRequest from "../types/AuthenticatedRequest.js";
import type AccessTokenPayload from "../types/AccessTokenPayload.js";

const authCheck = (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction,
) => {
    const accessToken = req.cookies?.accessToken;

    if (!accessToken) {
        throw new AppError("Authentication Required", 401);
    }

    const data = authHelper.verifyAccessToken(accessToken);

    if (!data || typeof data === "string") {
        throw new AppError("Authentication Required", 401);
    }

    req.user = data as AccessTokenPayload;
    next();
};

export default authCheck;
