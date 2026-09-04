import type { Request } from "express";
import type AccessTokenPayload from "./AccessTokenPayload.js";

export default interface AuthenticatedRequest extends Request {
    user?: AccessTokenPayload;
}
