import { z } from "zod";

const richTextSchema = z.object({
    type: z.literal("doc"),
    content: z.array(z.unknown()),
});

export const createNoteSchema = z.object({
    title: z.string().trim().min(1),
    content: richTextSchema,
});

export const updateNoteSchema = z
    .object({
        title: z.string().trim().min(1).optional(),
        content: richTextSchema.optional(),
    })
    .refine((data) => data.title !== undefined || data.content !== undefined, {
        message: "At least one field must be provided",
    });
