import dotenv from "dotenv";
dotenv.config();
import express from "express";
import type { Request, Response } from "express";
import connectDB from "./config/db.config.js";
import app from "./app/app.js";
import groq from "./services/ai.service.js";








const startServer = async () => {
    try {
        await connectDB();

        const port = process.env.PORT || 3000;

        app.listen(port, (): void => {
            console.log(`Server is running on port http://localhost:${port}`);
        })

    } catch (error) {
        console.error(`Server failed to start: ${error}`);
    }
}

startServer();


