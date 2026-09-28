import type { Response, NextFunction } from "express";
import type AuthenticatedRequest from "../types/AuthenticatedRequest.js";

const requireRole = (...roles: string[]) => {
    return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
        const userRole = req.user?.role;

        if (!userRole || !roles.includes(userRole)) {
            return res.status(403).json({
                success: false,
                message: "Access Denied",
            });
        }

        next();
    };
};

export default requireRole;
