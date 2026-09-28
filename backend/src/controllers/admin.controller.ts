import type AuthenticatedRequest from "../types/AuthenticatedRequest.js";
import type { Response, NextFunction } from "express";
import AppError from "../utils/AppError.js";
import adminService from "../services/admin.service.js";
import { nextTick } from "node:process";
import User from "../models/user.model.js";

class AdminController {
    async getAllUsers(
        req: AuthenticatedRequest,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const user = req.user?._id;
            const pageNumber = Number(req.query.page) || 1;
            const limitNumber = Number(req.query.limit) || 5;

            if (!user) {
                throw new AppError("User not found", 401);
            }

            const {users, totalUsers} = await adminService.getAllUsers(
                pageNumber,
                limitNumber,
            );

            return res.status(200).json({
                success: true,
                message: "All users data fetched successfully",
                total: totalUsers,
                page: pageNumber,
                limit: limitNumber,
                data: users,
            });
        } catch (error) {
            next(error);
        }
    }

    async getDashboardStats(
        req: AuthenticatedRequest,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const stats = await adminService.getDashboardStats();

            return res.status(200).json({
                success: true,
                message: "Dashboard statistics fetched successfully",
                data: stats,
            });
        } catch (error) {
            next(error);
        }
    }

    async getUserById(
        req: AuthenticatedRequest,
        res: Response,
        next: NextFunction,
    ) {
        const id = req.params.id as string;

        if (!id) {
            throw new AppError("UserId is required", 400);
        }

        const user = await adminService.getUserById(id);

        return res.status(200).json({
            success: true,
            message: "User  fetched successfully",
            data: user,
        });
    }
}

export default new AdminController();
