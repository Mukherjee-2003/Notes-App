import express from "express";
import type { Router } from "express";
import authCheck from "../middlewares/auth.middleware.js";
import requireRole from "../middlewares/role.middleware.js";
import adminController from "../controllers/admin.controller.js";

const router: Router = express.Router();

router
    .route("/users")
    .get(authCheck, requireRole("ADMIN"), adminController.getAllUsers);

router
    .route("/stats")
    .get(authCheck, requireRole("ADMIN"), adminController.getDashboardStats);

router
    .route("/users/:id")
    .get(authCheck, requireRole("ADMIN"), adminController.getUserById);

export default router;
