
import { BrevoClient } from "@getbrevo/brevo";

const brevo = new BrevoClient({
    apiKey: process.env.BREVO_API_KEY,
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
