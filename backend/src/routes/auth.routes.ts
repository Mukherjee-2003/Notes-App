import express from "express";
import type { Router } from "express";
import authController from "../controllers/auth.controller.js";
import authCheck from "../middlewares/auth.middleware.js";
const router: Router = express.Router();

router.route("/auth/register").post(authController.register);
router.route("/auth/login").post(authController.login);

router.route("/auth/me").get(authCheck, authController.dashboard);

router.route("/auth/logout").post(authController.logout);

router.route("/auth/refresh").post(authController.authRefresh);

router.route("/auth/verify-email").post(authController.verifyEmail);

router.route("/auth/forgot-password").post(authController.forgotPassword);

router.route("/auth/reset-password").post(authController.resetpassword);



export default router;
