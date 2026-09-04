export default interface AccessTokenPayload {
    _id: string;
    role: "USER" | "ADMIN";
    type: "ACCESS";
}
