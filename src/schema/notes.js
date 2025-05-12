import { z } from "zod";

export const notes = z.object({
  //TODO: create the title and content schema,
  title: z.string()
    .min(1, "Title is required")
    .max(50, "Title must be 50 characters or less"),
  // Make sure the title is required and the content is required
  // Make sure the title is max 50 characters and the content is max 500 characters
  content: z.string()
    .min(1, "Content is required")
    .max(500, "Content must be 50 characters or less"),
  });