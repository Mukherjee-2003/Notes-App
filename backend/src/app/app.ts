import express from "express";
import type { Request, Response, NextFunction } from "express";
import authRouter from "../routes/auth.routes.js";
import noteRouter from "../routes/note.routes.js";
import adminRouter from "../routes/admin.routes.js";
import cookieParser from "cookie-parser";
import cors from "cors";

const app = express();

app.use(
    cors({
        origin: process.env.FRONTEND_URL,
        credentials: true,
    }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

app.use("/api", authRouter);
app.use("/api", noteRouter);
app.use("/api/admin", adminRouter);

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
    console.error(err.stack);

    res.status(err.statusCode || 500).json({
        success: false,
        message: err.message || "Internal Server Error",
    });
});

export default app;
