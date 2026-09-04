import crypto from "crypto";

function generateRefreshToken() {
    const token = crypto.randomBytes(32).toString("hex");

    return token;
}

function hashRefreshToken(token: string): string {
    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

    return hashedToken;
}

function generateEmailVerificationToken() {
    const token = crypto.randomBytes(32).toString("hex");

    return token;
}

function hashEmailVerificationToken(token: string): string {
    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

    return hashedToken;
}

function generateResetPasswordToken() {
    return crypto.randomBytes(32).toString("hex");
}

function hashResetPasswordToken(token: string) {
    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

    return hashedToken;
}

export {
    generateRefreshToken,
    hashRefreshToken,
    generateEmailVerificationToken,
    hashEmailVerificationToken,
    generateResetPasswordToken,
    hashResetPasswordToken
};
