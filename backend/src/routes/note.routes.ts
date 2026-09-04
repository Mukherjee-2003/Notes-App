import express from "express";
import type { Router } from "express";
import authCheck from "../middlewares/auth.middleware.js";
import noteController from "../controllers/note.controller.js";
import validate from "../middlewares/validate.middleware.js";
import { createNoteSchema, updateNoteSchema } from "../schemas/note.schema.js";
const router: Router = express.Router();

router
    .route("/notes")
    .post(authCheck, validate(createNoteSchema), noteController.create);

router.route("/notes").get(authCheck, noteController.list);

router.route("/notes/:id").get(authCheck, noteController.singleNote);

router
    .route("/notes/:id")
    .put(authCheck, validate(updateNoteSchema), noteController.update);

router.route("/notes/:id").delete(authCheck, noteController.delete);

router.route("/notes/:id/summarize").post(authCheck,noteController.summaryAI);

export default router;
