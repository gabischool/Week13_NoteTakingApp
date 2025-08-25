import { z } from "zod";

//TODO: create the title and content schema,

export const noteSchema = z.object({
  // Make sure the title is required and the content is required
  // Make sure the title is max 50 characters and the content is max 500 characters

  title: z
    .string()
    .min(5, "Title is required")
    .max(50, "Title cannot be more than 50 characters"),

  content: z
    .string()
    .min(5, "Content is required")
    .max(100, "Content cannot be more than 500 characters"),
});
