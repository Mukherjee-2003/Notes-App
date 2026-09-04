import EmailVerificationToken from "../models/emailVerificationToken.model.js";
import { verifyEmailTemplate } from "../utils/htmlTemplates.js";
import {
    hashEmailVerificationToken,
    generateEmailVerificationToken,
} from "../utils/token.js";
import emailService from "./email.service.js";

class EmailVerificationService {
    async createEmailVerificationToken(userId: string) {
        const rawToken = generateEmailVerificationToken();

        const tokenHash = hashEmailVerificationToken(rawToken);

        const tokenExpiry = new Date(Date.now() + 15 * 60 * 1000);

        await EmailVerificationToken.create({
            user: userId,
            tokenHash,
            expiresAt: tokenExpiry,
        });

        return rawToken;
    }

    async sendVerificationMail(email: string, token: string) {
        const encodedToken = encodeURIComponent(token);
        const verificationUrl = `${process.env.FRONTEND_URL}/verify-email?token=${encodedToken}`;

        const htmlContent = verifyEmailTemplate(verificationUrl);

        const options = {
            to: email,
            subject: "Notes App - Verify Email",
            htmlContent,
        };

        await emailService.sendEmail(options);
    }
}

export default new EmailVerificationService();
