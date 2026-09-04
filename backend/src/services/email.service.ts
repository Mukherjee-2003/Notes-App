import { BrevoClient } from "@getbrevo/brevo";

const apiKey = process.env.BREVO_API_KEY;

if (!apiKey) {
    throw new Error("CRITICAL: BREVO_API_KEY environment variable is missing!");
}

const brevo = new BrevoClient({
    apiKey: apiKey,
});

class EmailService {
    async sendEmail(data: {
        to: string;
        subject: string;
        htmlContent: string;
    }) {
        await brevo.transactionalEmails.sendTransacEmail({
            sender: {
                name: process.env.BREVO_SENDER_NAME!,
                email: process.env.BREVO_SENDER_EMAIL!,
            },
            to: [
                {
                    email: data.to,
                },
            ],
            subject: data.subject,
            htmlContent: data.htmlContent,
        });
    }
}

export default new EmailService();
