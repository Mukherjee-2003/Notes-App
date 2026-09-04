import ResetPasswordToken from "../models/resetPasswordToken.js";
import { forgotPasswordTemplate } from "../utils/htmlTemplates.js";
import {
    generateResetPasswordToken,
    hashResetPasswordToken,
} from "../utils/token.js";
import emailService from "./email.service.js";

class PasswordResetService {
    async createPasswordResetToken(userId: string) {
        const rawToken = generateResetPasswordToken();

        const tokenHash = hashResetPasswordToken(rawToken);

        const expiresAt = new Date(Date.now() + 15 * 60 * 1000);

        await ResetPasswordToken.create({
            user: userId,
            tokenHash,
            expiresAt,
        });

        return rawToken;
    }

    async sendPasswordResetMail(email: string, token: string) {
        const encodedToken = encodeURIComponent(token);
        const resetPasswordUrl = `${process.env.FRONTEND_URL}/reset-password?token=${encodedToken}`;

        const htmlContent = forgotPasswordTemplate(resetPasswordUrl);

        const options = {
            to: email,
            subject: "Notes App - Reset Password",
            htmlContent,
        };

        await emailService.sendEmail(options);
    }
}

export default new PasswordResetService();
